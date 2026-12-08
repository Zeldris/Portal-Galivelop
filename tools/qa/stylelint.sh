#!/usr/bin/env bash
# Stylelint de los CSS del portal dentro de `npm run check` (retro 2026-12-08, P6): el mismo que corre
# `front.py run fast` en el pre-push, pero en segundos y sin Playwright. Un valor suelto (`16px` en vez de una
# variable) lo paraba solo el pre-push, tras el check y una subida fallida.
# Usa los paquetes que instala `front.py install` (fuera del árbol, en <git>/gw/front-node/). Si no están, avisa y
# no falla: en el CI el paso «Front» los instala y corre stylelint después del check.
set -euo pipefail
raiz="$(git rev-parse --show-toplevel)"
cd "$raiz"
comun="$(cd "$(git rev-parse --git-common-dir)" && pwd)"
modulos="$(ls -d "$comun"/gw/front-node/*/node_modules 2>/dev/null | head -1 || true)"
if [ -z "$modulos" ] || [ ! -x "$modulos/.bin/stylelint" ]; then
  echo "stylelint: sin los paquetes de front.py; no se comprueba aquí (lo hacen el pre-push y el CI)." \
    "Para tenerlo en el check: python3 .claude/gw/scripts/front.py install"
  exit 0
fi
# La configuración (front/.stylelintrc.json) resuelve sus `extends` desde su carpeta: front/node_modules (ignorado
# por git), un enlace que se quita al acabar si lo puso este script.
enlace=""
if [ ! -e front/node_modules ]; then
  ln -s "$modulos" front/node_modules
  enlace=front/node_modules
fi
trap '[ -n "$enlace" ] && rm -f "$enlace"' EXIT
mapfile -t globs < <(python3 .claude/gw/scripts/config.py get front.stylelintFiles)
"$modulos/.bin/stylelint" --config front/.stylelintrc.json "${globs[@]}"
echo "stylelint: ${globs[*]} en verde"
