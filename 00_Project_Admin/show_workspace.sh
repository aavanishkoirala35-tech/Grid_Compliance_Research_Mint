#!/usr/bin/env bash
set -euo pipefail
echo "Electricity Grid Compliance Research workspace"
echo "Current directory: $(pwd)"
echo
echo "Folders:"
find . -maxdepth 2 -type d | sort
echo
echo "CSV templates:"
find . -type f -name '*.csv' | sort
echo
echo "Optional applications on Linux Mint:"
echo "  sudo apt update"
echo "  sudo apt install libreoffice code"
echo "Note: VS Code package availability depends on your configured repositories."
echo
echo "Research dashboard:"
echo "  Open 00_Project_Admin/index.html in your browser"
