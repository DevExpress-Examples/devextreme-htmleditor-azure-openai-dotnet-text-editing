#!/bin/bash
# Script to run TextEditingServer

cd "$(dirname "$0")"
echo "Starting TextEditingServer on ports 5005 (HTTP) and 5006 (HTTPS)..."
dotnet run
