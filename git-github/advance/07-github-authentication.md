# GitHub Authentication

## 📚 Table of Contents
- [Authentication Methods](#authentication-methods)
- [SSH Authentication](#ssh-authentication)
- [HTTPS Authentication](#https-authentication)
- [Personal Access Tokens](#personal-access-tokens)
- [SSH Key Setup](#ssh-key-setup)
- [Troubleshooting](#troubleshooting)
- [Best Practices](#best-practices)

---

## Authentication Methods

### 1. SSH (Recommended)
- Uses SSH keys
- No password prompts
- More secure
- Best for frequent use

### 2. HTTPS
- Uses username/password or token
- Simpler setup
- Works everywhere
- Requires token for Git operations

### 3. GitHub CLI
- Uses `gh` command
- Handles authentication
- Modern approach

---

## SSH Authentication

### What is SSH?

**SSH (Secure Shell)** is a protocol for secure remote access. For Git, it provides passwordless authentication using cryptographic keys.

### Why Use SSH?

- **No passwords**: Authenticate once, use forever
- **More secure**: Public-key cryptography
- **Faster**: No credential prompts
- **Standard**: Industry standard for Git

### How SSH Works

```
1. Generate key pair (public + private)
2. Add public key to GitHub
3. Git uses private key to authenticate
4. GitHub verifies with public key
```

---

## SSH Key Setup

### Step 1: Check for Existing Keys

```bash
# Check for existing SSH keys
ls -al ~/.ssh

# Look for:
# id_rsa / id_rsa.pub (RSA)
# id_ed25519 / id_ed25519.pub (Ed25519 - recommended)
```

### Step 2: Generate SSH Key

```bash
# Generate Ed25519 key (recommended)
ssh-keygen -t ed25519 -C "your_email@example.com"

# Or RSA (if Ed25519 not supported)
ssh-keygen -t rsa -b 4096 -C "your_email@example.com"

# Follow prompts:
# Enter file in which to save the key: (Press Enter for default)
# Enter passphrase: (Optional, but recommended)
# Enter passphrase again:
```

### Step 3: Start SSH Agent

```bash
# Start SSH agent
eval "$(ssh-agent -s)"

# Add key to agent
ssh-add ~/.ssh/id_ed25519

# Or for RSA
ssh-add ~/.ssh/id_rsa
```

### Step 4: Copy Public Key

```bash
# Copy public key to clipboard

# macOS
pbcopy < ~/.ssh/id_ed25519.pub

# Linux
cat ~/.ssh/id_ed25519.pub | xclip -selection clipboard

# Windows (Git Bash)
cat ~/.ssh/id_ed25519.pub | clip

# Or display and copy manually
cat ~/.ssh/id_ed25519.pub
```

### Step 5: Add Key to GitHub

1. Go to GitHub.com
2. Click your profile → Settings
3. Click **SSH and GPG keys**
4. Click **New SSH key**
5. **Title**: Give it a name (e.g., "My Laptop")
6. **Key**: Paste your public key
7. Click **Add SSH key**

### Step 6: Test Connection

```bash
# Test SSH connection
ssh -T git@github.com

# Expected output:
# Hi username! You've successfully authenticated, but GitHub does not provide shell access.
```

---

## HTTPS Authentication

### Personal Access Token (PAT)

GitHub no longer accepts passwords for HTTPS. You need a **Personal Access Token**.

### Create Personal Access Token

1. Go to GitHub.com
2. Click profile → Settings
3. Click **Developer settings**
4. Click **Personal access tokens** → **Tokens (classic)**
5. Click **Generate new token (classic)**
6. **Note**: Give it a name
7. **Expiration**: Choose expiration
8. **Scopes**: Select needed permissions:
   - `repo` - Full control of private repositories
   - `workflow` - Update GitHub Action workflows
   - `write:packages` - Upload packages
9. Click **Generate token**
10. **Copy token immediately** (shown only once!)

### Use Token

```bash
# Clone with token
git clone https://github.com/user/repo.git
# Username: your-username
# Password: your-token (not your password!)

# Or in URL
git clone https://token@github.com/user/repo.git
```

### Store Credentials

```bash
# Cache credentials (15 minutes)
git config --global credential.helper cache

# Store permanently (less secure)
git config --global credential.helper store

# Use OS credential manager
# macOS
git config --global credential.helper osxkeychain

# Windows
git config --global credential.helper wincred

# Linux
git config --global credential.helper cache
```

---

## Switch Between SSH and HTTPS

### Change Remote URL to SSH

```bash
# View current URL
git remote -v

# Change to SSH
git remote set-url origin git@github.com:user/repo.git

# Verify
git remote -v
```

### Change Remote URL to HTTPS

```bash
# Change to HTTPS
git remote set-url origin https://github.com/user/repo.git

# Verify
git remote -v
```

---

## Multiple SSH Keys

### Use Different Keys for Different Accounts

```bash
# Create config file
vim ~/.ssh/config

# Add configuration:
# GitHub Personal
Host github.com-personal
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_ed25519_personal

# GitHub Work
Host github.com-work
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_ed25519_work

# Use different hosts
git clone git@github.com-personal:user/repo.git
git clone git@github.com-work:company/repo.git
```

---

## Troubleshooting

### Issue: Permission Denied

```bash
# Test connection
ssh -T git@github.com

# Error: Permission denied (publickey)

# Solutions:
# 1. Check key is added to agent
ssh-add -l

# 2. Add key to agent
ssh-add ~/.ssh/id_ed25519

# 3. Verify key is on GitHub
# Check GitHub Settings → SSH keys

# 4. Test with verbose output
ssh -vT git@github.com
```

### Issue: Wrong Key Used

```bash
# List keys in agent
ssh-add -l

# Remove all keys
ssh-add -D

# Add specific key
ssh-add ~/.ssh/id_ed25519

# Test
ssh -T git@github.com
```

### Issue: Key Not Found

```bash
# Check key exists
ls -la ~/.ssh/

# Generate new key if needed
ssh-keygen -t ed25519 -C "your_email@example.com"
```

### Issue: HTTPS Authentication Fails

```bash
# Clear cached credentials
git credential-cache exit

# Or remove stored credentials
# macOS: Keychain Access → search "github"
# Windows: Credential Manager → Windows Credentials

# Try again with token
git push
# Enter username and token (not password)
```

---

## Best Practices

### SSH Keys

1. **Use Ed25519**: More secure than RSA
2. **Use passphrase**: Protect private key
3. **One key per machine**: Don't share keys
4. **Rotate keys**: Change periodically
5. **Remove unused keys**: Clean up old keys

### Personal Access Tokens

1. **Use fine-grained tokens**: Only needed permissions
2. **Set expiration**: Don't use permanent tokens
3. **Name tokens**: Describe their purpose
4. **Revoke unused**: Delete old tokens
5. **Store securely**: Don't commit tokens

### General

1. **Use SSH for development**: Better experience
2. **Use HTTPS for CI/CD**: Simpler in automation
3. **Never commit keys/tokens**: Use environment variables
4. **Use different keys**: Personal vs work accounts
5. **Keep keys secure**: Protect private keys

---

## GitHub CLI Authentication

### Install GitHub CLI

```bash
# macOS
brew install gh

# Linux
# Follow: https://github.com/cli/cli/blob/trunk/docs/install_linux.md

# Windows
# Download from: https://cli.github.com/
```

### Authenticate

```bash
# Login
gh auth login

# Choose:
# - GitHub.com
# - HTTPS or SSH
# - Authenticate in browser
```

### Use GitHub CLI

```bash
# Clone with gh
gh repo clone user/repo

# Create repo
gh repo create

# Create PR
gh pr create
```

---

## Summary

**SSH Setup:**
1. Generate key: `ssh-keygen -t ed25519`
2. Add to agent: `ssh-add ~/.ssh/id_ed25519`
3. Add to GitHub: Settings → SSH keys
4. Test: `ssh -T git@github.com`

**HTTPS Setup:**
1. Create PAT: Settings → Developer settings → Tokens
2. Use token as password
3. Store credentials: `git config credential.helper`

**Best Practices:**
- Use SSH for development
- Use PAT for HTTPS
- Protect private keys
- Rotate keys/tokens regularly

---

**Next Steps:**
- Review [Git Cheat Sheet](./../README.md#cheat-sheet)
- Practice authentication setup
- Learn GitHub workflows
