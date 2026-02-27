# Git Configuration

## 📚 Table of Contents
- [Configuration Levels](#configuration-levels)
- [Basic Configuration](#basic-configuration)
- [Common Settings](#common-settings)
- [Aliases](#aliases)
- [Editor Configuration](#editor-configuration)
- [Viewing Configuration](#viewing-configuration)

---

## Configuration Levels

Git has three levels of configuration:

### 1. System Level (`/etc/gitconfig`)
Applies to all users on the system.

```bash
# Set system-wide config
git config --system user.name "System User"
git config --system user.email "system@example.com"
```

**File Location:**
- Linux/Mac: `/etc/gitconfig`
- Windows: `C:\ProgramData\Git\config`

### 2. Global Level (`~/.gitconfig`)
Applies to all repositories for current user.

```bash
# Set global config
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

**File Location:**
- Linux/Mac: `~/.gitconfig` or `~/.config/git/config`
- Windows: `C:\Users\YourName\.gitconfig`

### 3. Local Level (`.git/config`)
Applies only to current repository.

```bash
# Set local config
git config --local user.name "Project Name"
git config --local user.email "project@example.com"
```

**File Location:** `.git/config` in repository root

### Priority Order:
```
Local > Global > System
```

---

## Basic Configuration

### Essential Setup

```bash
# Set your name
git config --global user.name "John Doe"

# Set your email
git config --global user.email "john@example.com"

# Set default branch name
git config --global init.defaultBranch main

# Set default editor
git config --global core.editor "code --wait"  # VS Code
git config --global core.editor "vim"          # Vim
git config --global core.editor "nano"         # Nano

# Set default merge tool
git config --global merge.tool vimdiff
```

### Verify Configuration

```bash
# View all config
git config --list

# View global config
git config --global --list

# View local config
git config --local --list

# View specific setting
git config user.name
git config user.email
```

---

## Common Settings

### Core Settings

```bash
# Auto convert line endings
git config --global core.autocrlf true    # Windows
git config --global core.autocrlf input   # Mac/Linux

# Ignore file mode changes
git config --global core.fileMode false

# Set default push behavior
git config --global push.default simple

# Enable color output
git config --global color.ui auto

# Set compression level
git config --global core.compression 9
```

### Branch Settings

```bash
# Set default branch name
git config --global init.defaultBranch main

# Auto setup tracking
git config --global branch.autoSetupMerge always

# Set pull strategy
git config --global pull.rebase false  # merge (default)
git config --global pull.rebase true   # rebase
```

### Push Settings

```bash
# Default push behavior
git config --global push.default simple

# Push all branches
git config --global push.default matching

# Push current branch only
git config --global push.default current
```

### Pull Settings

```bash
# Pull with rebase
git config --global pull.rebase true

# Pull with merge (default)
git config --global pull.rebase false

# Fast-forward only
git config --global pull.ff only
```

---

## Aliases

### Create Aliases

```bash
# Short status
git config --global alias.st status

# Short checkout
git config --global alias.co checkout

# Short branch
git config --global alias.br branch

# Short commit
git config --global alias.ci commit

# Unstage
git config --global alias.unstage 'reset HEAD --'

# Last commit
git config --global alias.last 'log -1 HEAD'

# Visual log
git config --global alias.lg "log --color --graph --pretty=format:'%Cred%h%Creset -%C(yellow)%d%Creset %s %Cgreen(%cr) %C(bold blue)<%an>%Creset' --abbrev-commit"

# Amend last commit
git config --global alias.amend 'commit --amend --no-edit'

# Create and checkout branch
git config --global alias.cob 'checkout -b'

# Delete branch
git config --global alias.db 'branch -d'

# Force delete branch
git config --global alias.D 'branch -D'

# List branches
git config --global alias.b 'branch -a'

# Show current branch
git config --global alias.current 'rev-parse --abbrev-ref HEAD'
```

### Use Aliases

```bash
# Instead of: git status
git st

# Instead of: git checkout feature
git co feature

# Instead of: git log --oneline --graph --all
git lg
```

### Complex Aliases

```bash
# Show uncommitted changes
git config --global alias.uncommitted 'diff --name-only'

# Show what changed in last commit
git config --global alias.lastdiff 'diff HEAD~1 HEAD'

# Show file history
git config --global alias.hist 'log --pretty=format:"%h %ad | %s%d [%an]" --date=short'

# Undo last commit (keep changes)
git config --global alias.undo 'reset HEAD~1'

# Show branches with last commit
git config --global alias.branches 'branch -v'

# Show remote branches
git config --global alias.rbranches 'branch -r'
```

---

## Editor Configuration

### Set Default Editor

```bash
# VS Code
git config --global core.editor "code --wait"

# VS Code (Mac)
git config --global core.editor "code --wait"

# Vim
git config --global core.editor "vim"

# Nano
git config --global core.editor "nano"

# Sublime Text
git config --global core.editor "subl -n -w"

# Atom
git config --global core.editor "atom --wait"

# Notepad++ (Windows)
git config --global core.editor "'C:/Program Files/Notepad++/notepad++.exe' -multiInst -notabbar -nosession -noPlugin"
```

### Editor Environment Variable

```bash
# Set via environment variable
export GIT_EDITOR=vim
export EDITOR=vim
```

---

## Viewing Configuration

### List All Config

```bash
# All config (all levels)
git config --list

# All config with sources
git config --list --show-origin

# Global config only
git config --global --list

# Local config only
git config --local --list

# System config only
git config --system --list
```

### Get Specific Value

```bash
# Get value
git config user.name
git config user.email

# Get value from specific level
git config --global user.name
git config --local user.name
```

### Check if Setting Exists

```bash
# Check if setting exists
git config --get user.name

# Returns exit code 1 if not found
```

---

## Advanced Configuration

### Credential Helper

```bash
# Cache credentials (15 minutes default)
git config --global credential.helper cache

# Cache for specific time (1 hour)
git config --global credential.helper 'cache --timeout=3600'

# Store credentials (permanent, less secure)
git config --global credential.helper store

# Use OS credential manager (Windows)
git config --global credential.helper wincred

# Use OS credential manager (Mac)
git config --global credential.helper osxkeychain
```

### Diff and Merge Tools

```bash
# Set diff tool
git config --global diff.tool vimdiff
git config --global diff.tool vscode
git config --global diff.tool meld

# Set merge tool
git config --global merge.tool vimdiff
git config --global merge.tool vscode
git config --global merge.tool meld

# VS Code as diff tool
git config --global diff.tool vscode
git config --global difftool.vscode.cmd 'code --wait --diff $LOCAL $REMOTE'

# VS Code as merge tool
git config --global merge.tool vscode
git config --global mergetool.vscode.cmd 'code --wait $MERGED'
```

### URL Rewriting

```bash
# Rewrite URLs (useful for SSH/HTTPS switching)
git config --global url."https://github.com/".insteadOf git@github.com:

# Or reverse
git config --global url."git@github.com:".insteadOf https://github.com/
```

### Proxy Settings

```bash
# Set HTTP proxy
git config --global http.proxy http://proxy.example.com:8080

# Set HTTPS proxy
git config --global https.proxy https://proxy.example.com:8080

# Bypass proxy for specific URLs
git config --global http.https://github.com.proxy ""

# Remove proxy
git config --global --unset http.proxy
```

---

## Configuration File Format

### Direct Edit

You can edit config files directly:

```bash
# Edit global config
git config --global --edit

# Edit local config
git config --local --edit

# Or edit manually
# Global: ~/.gitconfig
# Local: .git/config
```

### File Format

```ini
[user]
    name = John Doe
    email = john@example.com

[core]
    editor = vim
    autocrlf = input

[alias]
    st = status
    co = checkout
    br = branch
    ci = commit

[branch]
    autoSetupMerge = always

[pull]
    rebase = false
```

---

## Remove Configuration

```bash
# Remove setting
git config --global --unset user.name

# Remove from specific level
git config --local --unset user.email

# Remove section
git config --global --remove-section alias
```

---

## Summary

**Configuration Levels:**
- System: All users
- Global: Current user, all repos
- Local: Current repo only

**Priority:** Local > Global > System

**Essential Settings:**
- `user.name` and `user.email` (required)
- `core.editor` (for commit messages)
- `init.defaultBranch` (default branch name)

**Useful Aliases:**
- Short commands: `st`, `co`, `br`, `ci`
- Complex operations: `lg`, `unstage`, `last`

---

**Next Steps:**
- Learn [Add and Commit](./05-add-commit.md)
- Study [Local vs Remote](./06-local-vs-remote.md)
- Understand [Branching](./../advance/01-branching.md)
