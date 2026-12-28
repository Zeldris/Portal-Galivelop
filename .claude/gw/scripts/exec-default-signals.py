#!/usr/bin/env python3
# galivelop-workflow v0.11.0
"""Run a command with SIGINT and SIGQUIT back at their default action.

A job started with `&` by a non-interactive shell inherits those two signals as ignored, and on macOS's bash 3.2
`trap - INT QUIT` does not undo it (the interrupt tests of tests/old-python.sh then fail on macOS CI). sigaction
does, and the ignored state is what exec would pass on (tests/check.sh, E22).

  python3 scripts/exec-default-signals.py <command> [args...]
"""
import os
import signal
import sys

if len(sys.argv) < 2:
    sys.exit("exec-default-signals: no command; usage: python3 scripts/exec-default-signals.py <command> [args...]")
signal.signal(signal.SIGINT, signal.SIG_DFL)
signal.signal(signal.SIGQUIT, signal.SIG_DFL)
# Python itself starts with SIGPIPE and SIGXFSZ ignored and exec would hand that on (`yes | head -n1` would then print
# "Broken pipe" instead of dying of SIGPIPE).
for _name in ("SIGPIPE", "SIGXFSZ"):
    if hasattr(signal, _name):
        signal.signal(getattr(signal, _name), signal.SIG_DFL)
try:
    os.execvp(sys.argv[1], sys.argv[1:])
except OSError as e:
    sys.exit("exec-default-signals: cannot run %s: %s" % (sys.argv[1], e))
