# Important Git Flags

## 📚 Table of Contents
- [Common Flags](#common-flags)
- [Add Flags](#add-flags)
- [Commit Flags](#commit-flags)
- [Push/Pull Flags](#pushpull-flags)
- [Branch Flags](#branch-flags)
- [Merge Flags](#merge-flags)
- [Log Flags](#log-flags)
- [Diff Flags](#diff-flags)
- [Reset Flags](#reset-flags)
- [Force Flags](#force-flags)

---

## Common Flags

### Verbose (-v, --verbose)

```bash
# Show detailed output
git remote -v
git branch -v
git tag -v
```

### Force (-f, --force)

```bash
# Force operation (use with caution)
git push -f
git branch -D branch-name
git checkout -f branch-name
```

### All (-a, --all)

```bash
# Apply to all
git add -A          # Stage all changes
git commit -a       # Commit all tracked files
git branch -a       # List all branches
git log --all       # Show all branches
```

---

## Add Flags

### Interactive (-i, --interactive)

```bash
# Interactive staging
git add -i

# Options:
# 1 - status
# 2 - update
# 3 - revert
# 4 - add untracked
# 5 - patch
# 6 - diff
# 7 - quit
# 8 - help
```

### Patch (-p, --patch)

```bash
# Stage changes interactively (chunk by chunk)
git add -p

# Options per hunk:
# y - stage this hunk
# n - don't stage
# q - quit
# a - stage this and all remaining
# d - don't stage this or any remaining
# s - split into smaller hunks
# e - manually edit hunk
```

### Update (-u, --update)

```bash
# Stage only modified files (not new files)
git add -u
git add --update
```

### Force (-f, --force)

```bash
# Add files even if ignored
git add -f file.txt
```

---

## Commit Flags

### Message (-m, --message)

```bash
# Commit with message
git commit -m "Your message"

# Multiple messages
git commit -m "Summary" -m "Details"
```

### All (-a, --all)

```bash
# Commit all tracked files (skip staging)
git commit -a -m "Message"

# Equivalent to:
git add -u
git commit -m "Message"
```

### Amend (--amend)

```bash
# Modify last commit
git commit --amend

# Amend with new message
git commit --amend -m "New message"

# Amend without changing message
git commit --amend --no-edit
```

### No Verify (--no-verify)

```bash
# Skip pre-commit hooks
git commit --no-verify -m "Message"
```

### Sign (-S, --gpg-sign)

```bash
# Sign commit with GPG
git commit -S -m "Signed commit"
```

---

## Push/Pull Flags

### Upstream (-u, --set-upstream)

```bash
# Push and set upstream
git push -u origin branch-name
```

### Force (-f, --force)

```bash
# Force push (DANGEROUS!)
git push -f
git push --force

# Force with lease (safer)
git push --force-with-lease
```

### All (--all)

```bash
# Push all branches
git push --all

# Push all tags
git push --tags
```

### Delete (--delete)

```bash
# Delete remote branch
git push origin --delete branch-name
```

### Rebase (--rebase)

```bash
# Pull with rebase
git pull --rebase

# Configure default
git config pull.rebase true
```

---

## Branch Flags

### Verbose (-v, --verbose)

```bash
# Show branch with last commit
git branch -v

# Show with tracking info
git branch -vv
```

### All (-a, --all)

```bash
# List all branches (local + remote)
git branch -a
```

### Remote (-r, --remotes)

```bash
# List remote branches only
git branch -r
```

### Delete (-d, --delete)

```bash
# Delete merged branch
git branch -d branch-name

# Force delete
git branch -D branch-name
```

### Move/Rename (-m, --move)

```bash
# Rename current branch
git branch -m new-name

# Rename specific branch
git branch -m old-name new-name
```

### Set Upstream (-u, --set-upstream-to)

```bash
# Set upstream
git branch -u origin/branch-name
```

### Unset Upstream (--unset-upstream)

```bash
# Remove upstream tracking
git branch --unset-upstream
```

---

## Merge Flags

### No Fast-Forward (--no-ff)

```bash
# Always create merge commit
git merge --no-ff feature-branch
```

### Fast-Forward Only (--ff-only)

```bash
# Only fast-forward, fail otherwise
git merge --ff-only feature-branch
```

### Squash (--squash)

```bash
# Combine all commits into one
git merge --squash feature-branch
git commit -m "Combined feature"
```

### No Commit (--no-commit)

```bash
# Merge but don't commit
git merge --no-commit feature-branch
# Review, then commit manually
```

### Abort (--abort)

```bash
# Cancel merge
git merge --abort
```

### Strategy (-s, --strategy)

```bash
# Specify merge strategy
git merge -s ours feature-branch
git merge -s theirs feature-branch
git merge -s recursive feature-branch
```

### Strategy Options (-X, --strategy-option)

```bash
# Merge strategy options
git merge -X ours feature-branch
git merge -X theirs feature-branch
```

---

## Log Flags

### Oneline (--oneline)

```bash
# One line per commit
git log --oneline
```

### Graph (--graph)

```bash
# Show branch graph
git log --graph

# With oneline
git log --graph --oneline --all
```

### All (--all)

```bash
# Show all branches
git log --all
```

### Decorated (--decorate)

```bash
# Show refs (branches, tags)
git log --decorate
```

### Stat (--stat)

```bash
# Show file statistics
git log --stat
```

### Patch (-p, --patch)

```bash
# Show changes
git log -p
```

### Since/Until

```bash
# Date range
git log --since="2 weeks ago"
git log --until="2024-01-01"
git log --since="2024-01-01" --until="2024-12-31"
```

### Author (--author)

```bash
# Filter by author
git log --author="John"
```

### Grep (--grep)

```bash
# Search commit messages
git log --grep="fix bug"
```

### Number (-n, --max-count)

```bash
# Limit number of commits
git log -10
git log --max-count=10
```

---

## Diff Flags

### Staged (--staged, --cached)

```bash
# Show staged changes
git diff --staged
git diff --cached
```

### Stat (--stat)

```bash
# Show statistics
git diff --stat
```

### Name Only (--name-only)

```bash
# Show file names only
git diff --name-only
```

### Word Diff (--word-diff)

```bash
# Word-level diff
git diff --word-diff
```

### Color (--color)

```bash
# Colored output
git diff --color=always
```

---

## Reset Flags

### Soft (--soft)

```bash
# Keep changes staged
git reset --soft HEAD~1
```

### Mixed (--mixed, default)

```bash
# Keep changes unstaged
git reset --mixed HEAD~1
git reset HEAD~1  # Same as above
```

### Hard (--hard)

```bash
# Discard all changes (DANGEROUS!)
git reset --hard HEAD~1
```

### Keep (--keep)

```bash
# Reset but keep local changes
git reset --keep HEAD~1
```

---

## Force Flags

### Force Push

```bash
# Force push (rewrites remote history)
git push -f
git push --force

# Safer: Force with lease
git push --force-with-lease
```

### Force Delete Branch

```bash
# Delete even if not merged
git branch -D branch-name
```

### Force Checkout

```bash
# Discard local changes
git checkout -f branch-name
```

---

## Summary

**Most Used Flags:**
- `-u` - Set upstream
- `-a` - All
- `-m` - Message
- `-v` - Verbose
- `-f` - Force (use carefully!)
- `-p` - Patch/interactive
- `--no-ff` - No fast-forward
- `--rebase` - Rebase instead of merge

**Dangerous Flags:**
- `--force` / `-f` - Can lose work
- `--hard` - Discards changes
- Use with extreme caution!

---

**Next Steps:**
- Learn [GitHub Authentication](./07-github-authentication.md)
- Review [Git Cheat Sheet](./../README.md#cheat-sheet)
