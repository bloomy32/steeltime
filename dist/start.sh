#!/bin/bash

# Steel:Time Production Startup Script
echo "🔧 Starting Steel:Time Production Server..."

# Check for required environment variables
if [ -z "$DATABASE_URL" ]; then
    echo "❌ Warning: DATABASE_URL not set - using fallback database"
fi

# Start the application
echo "🚀 Launching server on port ${PORT:-5000}..."
exec node index.js