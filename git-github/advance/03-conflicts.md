# Merging Conflicts

## 📚 Table of Contents
- [What are Conflicts?](#what-are-conflicts)
- [When Conflicts Occur](#when-conflicts-occur)
- [Identifying Conflicts](#identifying-conflicts)
- [Resolving Conflicts](#resolving-conflicts)
- [Conflict Markers](#conflict-markers)
- [Resolve Strategies](#resolve-strategies)
- [Tools for Conflicts](#tools-for-conflicts)
- [Preventing Conflicts](#preventing-conflicts)

---

## What are Conflicts?

A **conflict** occurs when Git cannot automatically merge changes because the same lines were modified differently in both branches.

### Conflict Example

```
Branch A changes:
Line 10: const apiUrl = "https://api.example.com";

Branch B changes:
Line 10: const apiUrl = "https://api.prod.com";

Result: CONFLICT (both modified)
```

---

## When Conflicts Occur

### Common Scenarios

1. **Same File, Same Lines**
   - Both branches modify same lines
   - Git can't decide which version to keep

2. **One Branch Deletes, Other Modifies**
   - One branch deletes file
   - Other branch modifies same file

3. **Both Branches Add Same File**
   - Both branches create file with same name
   - Different content

4. **Binary Files**
   - Images, PDFs, etc.
   - Git can't merge binary files

---

## Identifying Conflicts

### During Merge

```bash
# Attempt merge
git merge feature-branch

# Output:
# Auto-merging file.txt
# CONFLICT (content): Merge conflict in file.txt
# Automatic merge failed; fix conflicts and then commit the result.
```

### Check Status

```bash
# After conflict
git status

# Output:
# On branch main
# You have unmerged paths.
#   (fix conflicts and run "git commit")
#   (use "git merge --abort" to abort the merge)
#
# Unmerged paths:
#   (use "git add <file>..." to mark resolution)
#         both modified:   file.txt
```

### List Conflicted Files

```bash
# Show conflicted files
git diff --name-only --diff-filter=U

# Or
git status | grep "both modified"
```

---

## Conflict Markers

### Standard Markers

Git inserts conflict markers in conflicted files:

```
<<<<<<< HEAD
Current branch changes (your changes)
=======
Incoming branch changes (their changes)
>>>>>>> feature-branch
```

### Marker Breakdown

- `<<<<<<< HEAD` - Start of your changes
- `=======` - Separator
- `>>>>>>> feature-branch` - End of their changes

### Example Conflict

```javascript
// file.js
function calculateTotal(items) {
<<<<<<< HEAD
  const tax = 0.10;  // 10% tax
  return items.reduce((sum, item) => sum + item.price, 0) * (1 + tax);
=======
  const tax = 0.08;  // 8% tax
  return items.reduce((sum, item) => sum + item.price * (1 + tax), 0);
>>>>>>> feature-branch
}
```

---

## Resolving Conflicts

### Manual Resolution

#### Step 1: Open Conflicted File

```bash
# Edit file with conflicts
vim file.txt
# Or
code file.txt
```

#### Step 2: Choose Resolution

**Option A: Keep Your Changes**
```javascript
function calculateTotal(items) {
  const tax = 0.10;  // 10% tax
  return items.reduce((sum, item) => sum + item.price, 0) * (1 + tax);
}
```

**Option B: Keep Their Changes**
```javascript
function calculateTotal(items) {
  const tax = 0.08;  // 8% tax
  return items.reduce((sum, item) => sum + item.price * (1 + tax), 0);
}
```

**Option C: Combine Both**
```javascript
function calculateTotal(items) {
  const tax = 0.09;  // Compromise: 9% tax
  return items.reduce((sum, item) => sum + item.price * (1 + tax), 0);
}
```

#### Step 3: Remove Markers

Remove all conflict markers:
- `<<<<<<< HEAD`
- `=======`
- `>>>>>>> feature-branch`

#### Step 4: Stage Resolved File

```bash
# Mark conflict as resolved
git add file.txt

# Or add all resolved files
git add .
```

#### Step 5: Complete Merge

```bash
# Commit the merge
git commit

# Or with message
git commit -m "Merge feature-branch, resolve conflicts"
```

---

## Resolve Strategies

### Accept Current (Ours)

```bash
# Keep your version for all conflicts
git checkout --ours file.txt
git add file.txt
git commit
```

### Accept Incoming (Theirs)

```bash
# Keep their version for all conflicts
git checkout --theirs file.txt
git add file.txt
git commit
```

### Use Merge Tool

```bash
# Open merge tool
git mergetool

# Configure tool first:
git config --global merge.tool vimdiff
# Or vscode, meld, etc.
```

### Abort Merge

```bash
# Cancel merge, return to state before merge
git merge --abort

# Or
git reset --merge
```

---

## Tools for Conflicts

### VS Code

```bash
# VS Code has built-in conflict resolution
code file.txt

# Shows:
# - Accept Current Change
# - Accept Incoming Change
# - Accept Both Changes
# - Compare Changes
```

### Git Mergetool

```bash
# Configure tool
git config --global merge.tool vimdiff
git config --global merge.tool vscode
git config --global merge.tool meld

# Use tool
git mergetool

# VS Code as mergetool
git config --global merge.tool vscode
git config --global mergetool.vscode.cmd 'code --wait $MERGED'
```

### Command Line Tools

```bash
# Show conflicts
git diff

# Show both versions
git show :1:file.txt  # Common ancestor
git show :2:file.txt  # Your version
git show :3:file.txt  # Their version
```

---

## Preventing Conflicts

### Communication

- Coordinate with team
- Discuss who works on what files
- Use pull requests for review

### Frequent Merges

```bash
# Merge main into feature branch frequently
git checkout feature-branch
git merge main
# Resolve conflicts early
```

### Small Commits

- Commit often
- Small, focused changes
- Easier to resolve conflicts

### Use Branches Wisely

- Keep branches short-lived
- Merge frequently
- Delete merged branches

---

## Complex Conflict Scenarios

### Multiple Conflicts in One File

```javascript
// Multiple conflict sections
<<<<<<< HEAD
function oldFunction() {
=======
function newFunction() {
>>>>>>> feature-branch
  // ... code ...
}

<<<<<<< HEAD
  return oldValue;
=======
  return newValue;
>>>>>>> feature-branch
}
```

**Resolution:** Resolve each conflict section separately.

### File Deletion Conflicts

```bash
# One branch deletes, other modifies
git status
# Shows: deleted by us / modified by them

# Resolution options:
git rm file.txt        # Accept deletion
git add file.txt       # Accept modification
```

### Binary File Conflicts

```bash
# Binary files can't be merged
git status
# Shows: both modified (binary)

# Resolution:
git checkout --ours image.png    # Keep your version
git checkout --theirs image.png  # Keep their version
git add image.png
```

---

## Best Practices

### Before Merging

```bash
# 1. Update your branch
git pull origin main

# 2. Merge main into feature
git merge main
# Resolve conflicts here

# 3. Test after resolving
# Run tests, check functionality

# 4. Then merge feature to main
```

### During Resolution

1. **Understand both changes**
   - Read both versions
   - Understand intent

2. **Test resolution**
   - Run tests
   - Check functionality
   - Verify no regressions

3. **Document if needed**
   - Add comments explaining resolution
   - Update documentation

### After Resolution

```bash
# Verify resolution
git status
# Should show: "All conflicts fixed"

# Review changes
git diff --cached

# Commit
git commit -m "Resolve merge conflicts"
```

---

## Summary

**Conflict Resolution Steps:**
1. Identify conflicted files
2. Open and edit files
3. Choose resolution (ours/theirs/both)
4. Remove conflict markers
5. Stage resolved files
6. Commit merge

**Key Commands:**
- `git status` - See conflicts
- `git diff` - View conflicts
- `git add` - Mark resolved
- `git commit` - Complete merge
- `git merge --abort` - Cancel merge

**Prevention:**
- Communicate with team
- Merge frequently
- Keep branches short-lived
- Small commits

---

**Next Steps:**
- Learn [Revert](./04-revert.md)
- Study [Upstream](./05-upstream.md)
- Understand [Important Flags](./06-important-flags.md)
