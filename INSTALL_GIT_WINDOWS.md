# Installing Git on Windows - Quick Guide

## Step 1: Download Git

1. Go to: **https://git-scm.com/download/win**
2. The download should start automatically
3. If not, click the download button for Windows

## Step 2: Install Git

1. **Run the installer** (Git-2.x.x-64-bit.exe)
2. Click **"Next"** through the installation wizard
3. **Important settings to choose:**
   - **Editor**: Choose "Visual Studio Code" or "Notepad++" (or your preferred editor)
   - **Default branch name**: Select **"main"** (recommended)
   - **PATH environment**: Select **"Git from the command line and also from 3rd-party software"**
   - **Line ending conversions**: Select **"Checkout Windows-style, commit Unix-style line endings"**
   - **Terminal emulator**: Choose **"Use Windows' default console window"**
   - **Default behavior**: Select **"Git Credential Manager"**
4. Click **"Install"**
5. Wait for installation to complete
6. Click **"Finish"**

## Step 3: Verify Installation

1. **Close your current PowerShell/terminal window**
2. **Open a NEW PowerShell window** (important - Git won't be available until you restart)
3. Run this command:
   ```powershell
   git --version
   ```
4. You should see something like: `git version 2.43.0` (version number may vary)

## Step 4: Configure Git (After Installation)

Once Git is installed, run these commands in PowerShell:

```powershell
# Set your name (use your GitHub username or real name)
git config --global user.name "075prateek"

# Set your email (use your GitHub email)
git config --global user.email "your.email@example.com"

# Verify the configuration
git config --global --list
```

## Step 5: Continue with GitHub Setup

After Git is installed, you can follow the steps in `GITHUB_SETUP_GUIDE.md` to:
1. Create a GitHub repository
2. Initialize your project
3. Push your code to GitHub

---

## Troubleshooting

### If Git is still not recognized after installation:
1. **Close ALL terminal/PowerShell windows**
2. **Open a NEW PowerShell window**
3. Try `git --version` again

### If you get permission errors:
- Right-click PowerShell and select **"Run as Administrator"**
- Then try the git commands again

### Alternative: Use Git Bash
After installation, you can also use **Git Bash** (installed with Git):
1. Search for "Git Bash" in Windows Start menu
2. Open Git Bash
3. Navigate to your project: `cd "/c/Users/prateedu/Desktop/Cursor Project"`
4. Use the same git commands

---

**Next Steps:**
Once Git is installed, come back and we'll set up your GitHub repository!
