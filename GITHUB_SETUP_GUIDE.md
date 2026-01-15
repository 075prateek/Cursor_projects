# Complete GitHub Setup Guide

## Step 1: Install Git

### For Windows:
1. Download Git from: https://git-scm.com/download/win
2. Run the installer
3. During installation, use these recommended settings:
   - **Editor**: Choose your preferred editor (VS Code, Notepad++, etc.)
   - **Default branch name**: `main`
   - **PATH environment**: "Git from the command line and also from 3rd-party software"
   - **Line ending conversions**: "Checkout Windows-style, commit Unix-style line endings"
4. Complete the installation
5. **Restart your terminal/PowerShell** after installation

### Verify Installation:
Open a new terminal and run:
```bash
git --version
```
You should see something like: `git version 2.x.x`

---

## Step 2: Create a GitHub Account

1. Go to: https://github.com
2. Click **"Sign up"**
3. Enter your email, password, and username
4. Verify your email address
5. Complete the setup process

---

## Step 3: Create a New Repository on GitHub

1. Log in to GitHub
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `cursor-project` (or any name you prefer)
   - **Description**: "Next.js API Key Management with Google SSO"
   - **Visibility**: Choose **Public** or **Private**
   - **DO NOT** check "Initialize this repository with a README" (we'll push our code)
5. Click **"Create repository"**
6. **Copy the repository URL** - you'll see something like:
   ```
   https://github.com/yourusername/cursor-project.git
   ```

---

## Step 4: Configure Git (First Time Only)

Open your terminal/PowerShell and run these commands:

```bash
# Set your name (use your actual name)
git config --global user.name "Your Name"

# Set your email (use your GitHub email)
git config --global user.email "your.email@example.com"

# Verify the configuration
git config --global --list
```

---

## Step 5: Initialize Git in Your Project

Navigate to your project folder and run:

```bash
# Navigate to your project (if not already there)
cd "C:\Users\prateedu\Desktop\Cursor Project"

# Initialize git repository
git init

# Check status
git status
```

---

## Step 6: Add Files to Git

```bash
# Add all files to staging area
git add .

# Check what will be committed
git status
```

**Note**: Your `.gitignore` file is already set up to exclude:
- `node_modules/`
- `.env.local` (your secrets!)
- `.next/` (build files)
- Other unnecessary files

---

## Step 7: Create Your First Commit

```bash
# Create a commit with a message
git commit -m "Initial commit: Next.js API Key Management with Google SSO"

# View commit history
git log
```

---

## Step 8: Connect to GitHub Repository

```bash
# Add GitHub repository as remote (replace with YOUR repository URL)
git remote add origin https://github.com/yourusername/cursor-project.git

# Verify remote was added
git remote -v
```

---

## Step 9: Push to GitHub

```bash
# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

You'll be prompted for credentials:
- **Username**: Your GitHub username
- **Password**: Use a **Personal Access Token** (not your GitHub password)

---

## Step 10: Create Personal Access Token (For Authentication)

Since GitHub no longer accepts passwords:

1. Go to: https://github.com/settings/tokens
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Give it a name: "My Project Token"
4. Select expiration: Choose your preference
5. Check these scopes:
   - ✅ `repo` (Full control of private repositories)
6. Click **"Generate token"**
7. **COPY THE TOKEN IMMEDIATELY** (you won't see it again!)
8. Use this token as your password when pushing

---

## Step 11: Push Again (With Token)

```bash
git push -u origin main
```

When prompted:
- **Username**: Your GitHub username
- **Password**: Paste your Personal Access Token

---

## Common Git Commands You'll Use

### Daily Workflow:

```bash
# Check status of your files
git status

# Add specific file
git add filename.js

# Add all changed files
git add .

# Commit changes
git commit -m "Description of what you changed"

# Push to GitHub
git push

# Pull latest changes from GitHub
git pull

# View commit history
git log --oneline

# View changes in a file
git diff filename.js
```

### Useful Commands:

```bash
# See what branch you're on
git branch

# Create a new branch
git branch feature-name

# Switch to a branch
git checkout feature-name

# See all remotes
git remote -v

# Update remote URL if needed
git remote set-url origin https://github.com/yourusername/repo.git
```

---

## Troubleshooting

### If you get "fatal: not a git repository":
```bash
cd "C:\Users\prateedu\Desktop\Cursor Project"
git init
```

### If you get authentication errors:
- Make sure you're using a Personal Access Token, not your password
- Check that your token has `repo` scope

### If you want to update your .gitignore:
1. Edit `.gitignore` file
2. Run: `git add .gitignore`
3. Run: `git commit -m "Update .gitignore"`
4. Run: `git push`

### If you accidentally committed sensitive files (.env.local):
```bash
# Remove from git (but keep the file locally)
git rm --cached .env.local

# Commit the removal
git commit -m "Remove .env.local from repository"

# Push the change
git push
```

---

## Next Steps After Setup

1. **Always commit regularly**:
   ```bash
   git add .
   git commit -m "Add new feature"
   git push
   ```

2. **Write meaningful commit messages**:
   - ❌ Bad: "fix"
   - ✅ Good: "Fix login button styling issue"
   - ✅ Good: "Add user authentication to dashboard"

3. **Keep your repository updated**:
   ```bash
   git pull  # Get latest changes before starting work
   ```

4. **Create branches for new features**:
   ```bash
   git checkout -b feature-name
   # Make changes
   git add .
   git commit -m "Add feature"
   git push -u origin feature-name
   ```

---

## Security Reminders

⚠️ **IMPORTANT**: Never commit these files:
- `.env.local` (already in .gitignore ✅)
- `node_modules/` (already in .gitignore ✅)
- Any files with passwords, API keys, or secrets

Your `.gitignore` file is already configured correctly!

---

## Quick Reference Card

```bash
# First time setup
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/repo.git
git push -u origin main

# Daily workflow
git add .
git commit -m "Your message"
git push
```

---

**Need Help?**
- Git Documentation: https://git-scm.com/doc
- GitHub Guides: https://guides.github.com
- GitHub Support: https://support.github.com
