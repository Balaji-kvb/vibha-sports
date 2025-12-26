#!/bin/bash

# Vibha Sports - Quick Deployment Script
# This script helps you prepare for deployment

echo "🚀 Vibha Sports Deployment Helper"
echo "=================================="
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing Git repository..."
    git init
    echo "✅ Git initialized"
else
    echo "✅ Git already initialized"
fi

# Create .gitignore if it doesn't exist
if [ ! -f ".gitignore" ]; then
    echo "📝 Creating .gitignore..."
    cat > .gitignore << 'EOL'
# Dependencies
node_modules/
package-lock.json

# Environment variables
.env
.env.local
.env.production

# Build outputs
client/dist/
client/build/

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbnails.db

# Logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
EOL
    echo "✅ .gitignore created"
else
    echo "✅ .gitignore exists"
fi

# Stage all files
echo ""
echo "📋 Staging files for commit..."
git add .

# Show status
echo ""
echo "📊 Git Status:"
git status --short

echo ""
echo "=================================="
echo "✅ Ready for deployment!"
echo ""
echo "Next steps:"
echo "1. Run: git commit -m 'Initial commit - Ready for deployment'"
echo "2. Create a GitHub repository"
echo "3. Run: git remote add origin <your-repo-url>"
echo "4. Run: git push -u origin main"
echo "5. Follow DEPLOYMENT.md for the rest!"
echo ""
echo "🎓 Good luck impressing your mentor! 🌟"
