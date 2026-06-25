#!/bin/bash
# Script to run SmartPasteServer

cd "$(dirname "$0")"
echo "Starting SmartPasteServer on ports 5005 (HTTP) and 5006 (HTTPS)..."
dotnet run
