#!/bin/bash
# Prueba los ganchos y scripts del flujo (Galivelop-workflow, en .githooks/ y .claude/gw/scripts/) con la
# configuración del portal (.claude/gw.json): sintaxis de todos y la regla de .githooks/pre-push para subir a main, en
# un clon temporal aislado de la configuración de git del equipo y con un `npm` simulado (la regla de main se prueba
# sin repetir los tests). Los casos de «contenido» son los de la tarea semanal: tiene que poder publicar sola.
set -uo pipefail
raiz="$(cd "$(dirname "$0")/../../.." && pwd)"
fallos=0
for f in "$raiz"/.githooks/* "$raiz"/.claude/gw/scripts/*.sh "$raiz"/tools/qa/tests/*.sh; do
  bash -n "$f" || { echo "test-ganchos: sintaxis rota en ${f#$raiz/}"; fallos=1; }
done
for f in "$raiz"/.claude/gw/scripts/*.py "$raiz"/.claude/skills/*/scripts/*.py; do
  [ -f "$f" ] || continue
  python3 -c 'import ast, sys; ast.parse(open(sys.argv[1]).read())' "$f" 2>/dev/null \
    || { echo "test-ganchos: Python roto en ${f#$raiz/}"; fallos=1; }
done
# Tests de los scripts de las skills nacidas en el portal: siempre, lleven o no versión (retro 2026-11-05, R2: con
# «version:» se saltaban en silencio). Las del flujo (con «version:» y fuera de esta lista) se saltan: sus tests esperan
# el árbol del repo del flujo y se corren allí. Una skill con tests que no es de ninguno de los dos grupos, falla.
PROPIAS=" gw-portal "
for d in "$raiz"/.claude/skills/*/scripts; do
  ls "$d"/test_*.py > /dev/null 2>&1 || continue
  skill="$(basename "${d%/scripts}")"
  if [[ "$PROPIAS" != *" $skill "* ]]; then
    grep -qE '^ +version:' "${d%/scripts}/SKILL.md" 2>/dev/null && continue
    echo "test-ganchos: la skill $skill tiene tests y no está en PROPIAS ni es del flujo (sin «version:»); añádela a PROPIAS en ${0#$raiz/}"
    fallos=1
    continue
  fi
  python3 -m unittest discover -s "$d" > /dev/null 2>&1 \
    || { echo "test-ganchos: fallan los tests de ${d#$raiz/} (python3 -m unittest discover -s ${d#$raiz/})"; fallos=1; }
done
python3 "$raiz/.claude/gw/scripts/config.py" --root "$raiz" validate > /dev/null \
  || { echo "test-ganchos: .claude/gw.json no es válido"; fallos=1; }
# Claves de .claude/gw.json que el pre-push lee del commit que se sube, fijadas aquí (retro 2026-10-22, F18 del
# piloto): frena un cambio accidental (que ampliaría lo que llega a main sin marca o cambiaría qué se comprueba), no
# uno deliberado que toque también este test; eso lo arregla el flujo (F18). Si se cambian a propósito, aquí también.
cfg() { python3 "$raiz/.claude/gw/scripts/config.py" --root "$raiz" get "$@"; }
fijar() {  # fijar <clave> <valor esperado> [--json]
  local real; real="$(cfg "$1" ${3:-})" || { echo "test-ganchos: no pude leer $1 de .claude/gw.json"; fallos=1; return; }
  [ "$real" = "$2" ] || { echo "test-ganchos: $1 de .claude/gw.json cambió; si es a propósito, cámbialo también aquí: $real"; fallos=1; }
}
fijar content '["^docs/", "^src/data/.*\\.json$", "^public/.*\\.(webp|png|jpe?g|svg|ico)$", "^(README|GLOSSARY|REVIEW|CLAUDE|AGENTS)\\.md$", "^\\.claude/skills/.*\\.md$"]' --json
fijar check '["npm run check", "python3 .claude/gw/scripts/generated-check.py", "python3 .claude/gw/scripts/ci-local.py --validate"]' --json
fijar reviewMark docs/records/reviewed.txt
fijar protectedBranch main
fijar pushToProtected direct
# Lo propio del portal en el CI del flujo (retro 2026-11-02: `/gw-update` lo quitó sin avisar): Node 22 como
# pages.yml y el build de la web tras el check.
for linea in 'node-version: 22' 'run: npm run build'; do
  grep -qF -- "$linea" "$raiz/.github/workflows/check.yml" \
    || { echo "test-ganchos: .github/workflows/check.yml ya no tiene «$linea» (lo propio del portal); devuélvelo"; fallos=1; }
done
# Lo versionado del flujo y de este test no puede estar en el .gitignore del repo (F3 del piloto: .claude/* ocultaba
# .claude/gw.json). Solo el .gitignore del repo: el global de cada equipo no cuenta.
for f in .claude/gw.json .claude/gw/scripts/config.py .claude/gw/scripts/is-code.sh .claude/gw/scripts/reviewed.sh \
         .claude/gw/schema/gw.schema.json .claude/skills/retro/SKILL.md .claude/settings.json .githooks/pre-push \
         .githooks/pre-commit .github/workflows/check.yml tools/qa/tests/test-ganchos.sh; do
  git -C "$raiz" -c core.excludesFile=/dev/null check-ignore -q --no-index "$f" \
    && { echo "test-ganchos: $f está en el .gitignore y no se subiría"; fallos=1; }
done
tmp="$(mktemp -d)" || exit 1
trap 'rm -rf "$tmp"' EXIT
# checkWrapper (turno de CPU con gvrun): la orden corre siempre, con sus argumentos y su código de salida; un wrapper
# que se los comiera daría el check por verde. Con un gvrun falso, que apunta en «turnos» cuándo da la plaza.
wrapper="$(cfg checkWrapper)"
mkdir "$tmp/falso"
cat > "$tmp/falso/gvrun" <<'FALSO'
#!/bin/bash
[ "$GVRUN_FALSO" = 125 ] && exit 125
[[ " $* " == *" --timeout 0 "* ]] && exit "$GVRUN_FALSO"
while [ "$1" != -- ]; do shift; done
shift; echo turno >> "$(dirname "$0")/turnos"; exec "$@"
FALSO
chmod +x "$tmp/falso/gvrun"
envuelta() {  # envuelta <nombre> <PATH> <lo que devuelve la sonda de gvrun> <turnos esperados> <aviso esperado | ->
  local salida r turnos
  : > "$tmp/falso/turnos"
  salida="$(PATH="$2" GVRUN_FALSO="$3" bash -c "$wrapper bash -c 'echo \"corre: a  b\"; exit 7'" 2>&1)"; r=$?
  turnos="$(wc -l < "$tmp/falso/turnos")"
  if [ "$r" != 7 ] || [ "$turnos" != "$4" ] || ! grep -qF 'corre: a  b' <<< "$salida"; then
    echo "test-ganchos: checkWrapper «$1»: salió $r (se esperaba 7) con $turnos turnos (se esperaban $4): $salida"; fallos=1
  fi
  if [ "$5" != - ] && ! grep -qF -- "$5" <<< "$salida"; then echo "test-ganchos: checkWrapper «$1» no dice «$5»"; fallos=1; fi
}
envuelta "plaza libre"     "$tmp/falso:/usr/bin:/bin" 0   1 -
envuelta "plazas ocupadas" "$tmp/falso:/usr/bin:/bin" 75  1 -
envuelta "gvrun roto"      "$tmp/falso:/usr/bin:/bin" 125 0 "se corre sin turno de CPU"
envuelta "sin gvrun"       "/usr/bin:/bin"            0   0 -
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1
# Desde la 0.10.0 el pre-push no sube a main sin la lista de nombres privados (privateCheck.requireNames). Aquí se
# prueba la regla de main, no esa lista: una de prueba, para que el resultado no dependa del equipo ni del entorno.
export GW_LOCAL_JSON='{"privateNames": ["nombre-de-prueba-del-test"]}'
unset CLAUDECODE
# Montaje: cualquier fallo aquí para el test (nunca sigue en la carpeta del repo).
(
  set -e
  git -C "$tmp" init -q r && cd "$tmp/r"
  git symbolic-ref HEAD refs/heads/main
  git config user.email t@t; git config user.name t; git config commit.gpgsign false; git config core.hooksPath /dev/null
  mkdir -p .githooks .claude/gw docs/records src/data public bin
  cp "$raiz/.githooks/pre-push" "$raiz/.githooks/pre-commit" .githooks/; cp -R "$raiz/.claude/gw/scripts" "$raiz/.claude/gw/schema" .claude/gw/; cp "$raiz/.claude/gw.json" .claude/
  # Sin front/ en el repo de prueba: ni tokens ni generados que comprobar (generated-check.py sale en 0). Sin
  # checkWrapper: este test ya corre con la plaza de CPU de gvrun, y pedir otra desde dentro lo dejaría esperando.
  python3 -c 'import json,sys; p=sys.argv[1]; c=json.load(open(p)); c["front"]["tokens"]=None; c["generated"]=[]; c.pop("checkWrapper",None); json.dump(c,open(p,"w"),indent=2)' .claude/gw.json
  printf '#!/bin/sh\nexit 0\n' > bin/npm; chmod +x bin/npm
  echo bin/ > .gitignore
  echo a > src/data/a.json; printf '# Pendiente\n\n## Pendiente\n' > docs/records/pending.md; echo d > docs/d.md; git add -A; git commit -qm base; git tag base
  echo x > src/codigo.ts; git add -A; git commit -qm codigo; git tag codigo
  git rev-parse HEAD > docs/records/reviewed.txt; git add -A; git commit -qm marca
  echo y >> docs/d.md; git commit -qam contenido; git tag marcado
  echo z >> src/codigo.ts; git commit -qam mas; git tag tras-marca
  # Semana tipo de la tarea semanal sobre lo ya publicado (marcado): ficha, imagen y bitácora.
  git checkout -q -b semanal marcado
  echo b >> src/data/a.json; echo img > public/nueva.webp; echo e >> docs/d.md; git add -A; git commit -qm semana
  git tag semana
  git checkout -q -b otra base
  echo c >> src/data/a.json; git commit -qam solo-contenido; git tag solo-contenido
  echo w > src/otro.ts; git add -A; git commit -qm codigo-otra
  mkdir -p docs/records; git rev-parse codigo > docs/records/reviewed.txt; git add -A; git commit -qm marca-ajena; git tag marca-ajena
  echo basura > docs/records/reviewed.txt; git commit -qam marca-basura; git tag marca-basura
  # Qué es código y qué contenido con el `content` del portal (una ruta por regla).
  git checkout -q -b rama-tipos base
  mkdir -p .claude/skills/x/scripts public
  for f in .claude/skills/x/SKILL.md .claude/skills/x/scripts/a.py public/a.html public/b.webp public/c.png AGENTS.md \
           CLAUDE.md README.md docs/x.md src/data/p.json src/data/p.ts src/x.md .claude/gw/gw-opt-tokens.md package.json; do
    echo t > "$f"
  done
  git add -A; git commit -qm tipos; git tag tipos
  git checkout -q -b flujo marcado
  echo '# cambio' >> .claude/gw/scripts/is-code.sh; git commit -qam flujo; git tag cambio-flujo
) || { echo "test-ganchos: no pude montar el repo de prueba"; exit 1; }
cd "$tmp/r" || exit 1
export PATH="$tmp/r/bin:$PATH"
sha() { git rev-parse "$1^{commit}"; }
caso() {  # caso <nombre> <sale 0|1> <sha local> <sha remoto> [<motivo esperado en la salida>]
  local salida r
  if [ "$2" = 1 ] && [ -z "${5:-}" ]; then echo "test-ganchos: «$1» espera un rechazo sin decir el motivo"; fallos=1; return; fi
  salida="$(echo "refs/heads/x $3 refs/heads/main $4" | bash .githooks/pre-push origin 2>&1)"; r=$?
  [ "$r" = "$2" ] || { echo "test-ganchos: «$1» salió $r y se esperaba $2"; echo "$salida" | tail -n 3; fallos=1; return; }
  if [ -n "${5:-}" ] && ! printf '%s\n' "$salida" | grep -q -- "$5"; then
    echo "test-ganchos: «$1» no dice «$5»"; echo "$salida" | tail -n 3; fallos=1
  fi
}
B=$(sha base)
caso "código sin marca"                    1 "$(sha codigo)"         "$B" "has no review mark"
caso "marca y contenido después"           0 "$(sha marcado)"        "$B"
caso "código tras la marca"                1 "$(sha tras-marca)"     "$B" "code changed after the review mark"
caso "solo contenido"                      0 "$(sha solo-contenido)" "$B"
caso "marca de otra rama"                  1 "$(sha marca-ajena)"    "$B" "is not an ancestor"
caso "marca basura"                        1 "$(sha marca-basura)"   "$B" "which is not a commit"
caso "tarea semanal sobre main publicado"  0 "$(sha semana)"         "$(sha marcado)"
caso "tarea semanal desde la base"         0 "$(sha semana)"         "$B"
caso "script del flujo tras la marca"      1 "$(sha cambio-flujo)"   "$(sha marcado)" "code changed after the review mark"
caso "main nuevo (remoto vacío)"           1 "$(sha codigo)"         0000000000000000000000000000000000000000 "has no review mark"
caso "main remoto desconocido"             1 "$(sha marcado)"        1111111111111111111111111111111111111111 "which this clone does not have"
# is-code.sh: exactamente estos son código entre base y tipos.
esperado=".claude/gw/gw-opt-tokens.md
.claude/skills/x/scripts/a.py
package.json
public/a.html
src/data/p.ts
src/x.md"
obtenido="$(bash .claude/gw/scripts/is-code.sh "$B" "$(sha tipos)" | sort)"
[ "$obtenido" = "$esperado" ] || { echo "test-ganchos: is-code.sh clasifica mal; código:"; echo "$obtenido" | sed 's/^/  /'; fallos=1; }
# pre-commit (como agente) sobre un commit tipo de la tarea semanal: ficha, imagen y bitácora pasan.
cp "$raiz/.githooks/pre-commit" .githooks/
git checkout -q semana 2>/dev/null
echo '{"novedades": [{"fecha": "2026-10-25", "texto": {"es": "Arte nuevo", "gl": "Arte novo", "en": "New art"}}]}' > src/data/a.json
echo img2 > public/otra.webp; echo "- Revisión semanal: 1 novedad." >> docs/d.md; git add -A
salida="$(CLAUDECODE=1 bash .githooks/pre-commit 2>&1)" \
  || { echo "test-ganchos: el pre-commit rechaza un commit de la tarea semanal:"; echo "$salida" | tail -n 5; fallos=1; }
git reset -q --hard
# pre-commit: una palabra que solo acaba en un prefijo de clave (musk-tells-…) pasa; una clave con su forma, no. La
# clave se arma por partes para que este archivo no la lleve escrita.
# El reset de arriba quita los ganchos copiados (estaban en el índice): se copian otra vez y se añade solo lo de cada caso.
cp "$raiz/.githooks/pre-commit" "$raiz/.githooks/commit-msg" .githooks/
clave="s""k-$(printf 'a%.0s' $(seq 1 24))"
precommit_clave() {  # precommit_clave <nombre> <sale 0|1> <línea añadida>
  local salida r
  echo "$3" > src/clave.ts; git add src/clave.ts
  salida="$(CLAUDECODE=1 bash .githooks/pre-commit 2>&1)"; r=$?
  git reset -q --hard
  [ "$r" = "$2" ] || { echo "test-ganchos: pre-commit «$1» salió $r y se esperaba $2"; echo "$salida" | tail -n 3; fallos=1; return; }
  if [ "$2" = 1 ] && ! printf '%s\n' "$salida" | grep -q "shaped like a key or token"; then
    echo "test-ganchos: pre-commit «$1» no dice el motivo"; echo "$salida" | tail -n 3; fallos=1
  fi
}
precommit_clave "clave con su forma"          1 "const k = '$clave';"
precommit_clave "palabra que acaba en prefijo" 0 "const u = 'https://x.com/mu$clave';"
# commit-msg: sin `logRows` (el portal), comprueba la bitácora solo si el commit la lleva y solo avisa (una celda de más
# de 800 caracteres): nunca corta el commit, tampoco el de la tarea semanal.
bitacora() { printf '# Bitácora\n\n## Estado actual\n\n| | |\n|---|---|\n| **Actualizado** | 2026-11-02 |\n| **Siguiente paso** | %s |\n\n## Pendiente\n\nLo pendiente está en [`docs/records/pending.md`](records/pending.md); se añade y se quita allí.\n' "$1" > docs/handoff.md; git add docs/handoff.md; }
commitmsg() {  # commitmsg <nombre> <sale 0|1> <aviso esperado, o «-» si no debe avisar>
  local salida r
  echo "x" > .git/COMMIT_EDITMSG
  salida="$(bash .githooks/commit-msg .git/COMMIT_EDITMSG 2>&1)"; r=$?
  git reset -q --hard
  [ "$r" = "$2" ] || { echo "test-ganchos: commit-msg «$1» salió $r y se esperaba $2"; echo "$salida" | tail -n 3; fallos=1; return; }
  if [ "$3" = - ]; then
    [ -z "$salida" ] || { echo "test-ganchos: commit-msg «$1» avisa sin motivo:"; echo "$salida" | tail -n 3; fallos=1; }
  elif ! printf '%s\n' "$salida" | grep -q -- "$3"; then
    echo "test-ganchos: commit-msg «$1» no dice «$3»"; echo "$salida" | tail -n 3; fallos=1
  fi
}
larga="$(printf 'x%.0s' $(seq 1 900))"
bitacora seguir;                                    commitmsg "bitácora corta"                 0 -
bitacora "$larga"; echo z >> src/data/a.json
git add src/data/a.json; git reset -q docs/handoff.md; commitmsg "celda larga, bitácora fuera"  0 -
bitacora "$larga";                                  commitmsg "celda larga en el commit"       0 "has 900 characters (limit 800)"
[ $fallos = 0 ] && echo "test-ganchos: ganchos en verde (sintaxis, config, content, pre-commit, commit-msg y regla de main)."
exit $fallos
