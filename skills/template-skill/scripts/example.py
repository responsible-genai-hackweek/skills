#!/usr/bin/env python3
"""Generate a greeting line. Usage: example.py <name>"""

import sys

name = sys.argv[1] if len(sys.argv) > 1 else "friend"
print(f"Happy hacking, {name}!")
