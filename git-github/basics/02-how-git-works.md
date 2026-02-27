# How Git Works Internally

## 📚 Table of Contents
- [Git Objects](#git-objects)
- [Commits](#commits)
- [Branches](#branches)
- [The Staging Area](#the-staging-area)
- [Git References](#git-references)
- [How Commands Work](#how-commands-work)

---

## Git Objects

Git stores everything as **objects** in `.git/objects/` directory.

### Types of Objects:

#### 1. Blob (Binary Large Object)
- Stores file contents
- One blob per file version
- Identified by SHA-1 hash

```
File: hello.txt
Content: "Hello World"
SHA-1: a5b8c3d4e5f6...
```

#### 2. Tree
- Represents a directory
- Contains references to blobs and other trees
- Like a filesystem directory

```
Tree: project/
├── blob: hello.txt → a5b8c3...
├── blob: readme.md → f1e2d3...
└── tree: src/ → c4b5a6...
```

#### 3. Commit
- Snapshot of repository at a point in time
- Points to a tree (root directory)
- Contains metadata (author, date, message, parent)

```
Commit: abc123...
├── Tree: project/ → def456...
├── Parent: xyz789... (previous commit)
├── Author: John Doe <john@example.com>
├── Date: 2024-01-15
└── Message: "Add new feature"
```

#### 4. Tag
- Named reference to a specific commit
- Used for releases/versions

---

## Commits

### Commit Structure:

```
Commit Object:
├── SHA-1 Hash (unique identifier)
├── Tree (points to root directory snapshot)
├── Parent(s) (previous commit(s))
├── Author (name and email)
├── Committer (name and email)
├── Date (timestamp)
└── Message (commit message)
```

### Commit Chain:

```
Commit A (abc123)
    ↓
Commit B (def456) [parent: abc123]
    ↓
Commit C (ghi789) [parent: def456]
```

Each commit points to its parent, creating a chain.

### First Commit:

```
Initial Commit (abc123)
├── Tree: project/
└── Parent: (none)
```

---

## Branches

### What is a Branch?

A **branch** is a **pointer** to a commit.

```
main branch → Commit C (ghi789)
                ↓
              Commit B (def456)
                ↓
              Commit A (abc123)
```

### Branch Creation:

```
Before:
main → Commit C

After creating feature branch:
main → Commit C
feature → Commit C (points to same commit)
```

### Branch Development:

```
main → Commit C
feature → Commit D (new commit on feature)
         ↓
       Commit C
```

### Branch Files:

Branches are stored in `.git/refs/heads/`:

```
.git/refs/heads/main → abc123def456...
.git/refs/heads/feature → ghi789jkl012...
```

---

## The Staging Area

### What is the Staging Area?

The **staging area** (also called **index**) is a file (`.git/index`) that tracks:
- Which files are staged for next commit
- File contents (blob references)
- File metadata (permissions, timestamps)

### How Staging Works:

```
1. Working Directory:
   - file1.txt (modified)
   - file2.txt (modified)
   - file3.txt (untracked)

2. git add file1.txt file3.txt
   Staging Area:
   - file1.txt (staged)
   - file3.txt (staged)
   - file2.txt (not staged)

3. git commit
   Repository:
   - Creates commit with staged files
   - Staging area cleared
```

### Index File:

The `.git/index` file contains:
- File paths
- SHA-1 hashes of file contents
- Timestamps
- File permissions

---

## Git References

### What are References?

**References** (refs) are pointers to commits. They make it easy to refer to commits by name instead of SHA-1 hash.

### Types of References:

#### 1. Branch References
Located in `.git/refs/heads/`:

```
.git/refs/heads/main → abc123...
.git/refs/heads/feature → def456...
```

#### 2. Remote References
Located in `.git/refs/remotes/`:

```
.git/refs/remotes/origin/main → xyz789...
.git/refs/remotes/origin/feature → uvw012...
```

#### 3. Tag References
Located in `.git/refs/tags/`:

```
.git/refs/tags/v1.0.0 → abc123...
.git/refs/tags/v1.1.0 → def456...
```

### HEAD Reference:

**HEAD** is a special reference that points to the current branch:

```
HEAD → refs/heads/main → abc123...
```

When you checkout a branch:
```
git checkout feature
HEAD → refs/heads/feature → def456...
```

---

## How Commands Work

### git add

```
1. Read file from working directory
2. Create blob object with file content
3. Store blob in .git/objects/
4. Update .git/index with file path and blob hash
```

### git commit

```
1. Read all entries from .git/index
2. Create tree object representing directory structure
3. Create commit object with:
   - Tree reference
   - Parent commit (current HEAD)
   - Author, date, message
4. Update HEAD to point to new commit
5. Clear staging area (index)
```

### git branch

```
1. Create new file in .git/refs/heads/
2. File contains SHA-1 of current commit
3. Branch now points to that commit
```

### git checkout

```
1. Read branch reference
2. Update HEAD to point to branch
3. Update working directory to match commit
4. Update staging area
```

### git merge

```
1. Find common ancestor (merge base)
2. Compare changes in both branches
3. Create merge commit with two parents:
   - Current branch commit
   - Branch being merged
4. Update current branch to point to merge commit
```

### git push

```
1. Send local commits to remote
2. Update remote references
3. Remote repository receives objects
```

### git pull

```
1. Fetch changes from remote (git fetch)
2. Merge remote changes into current branch (git merge)
```

---

## Git's Efficiency

### Why Git is Fast:

1. **Content-Addressable Storage**
   - Objects identified by content hash
   - Same content = same hash (deduplication)

2. **Compression**
   - Objects are compressed (zlib)
   - Saves disk space

3. **Delta Compression**
   - Similar objects stored as deltas
   - Further reduces storage

4. **Local Operations**
   - Most operations are local
   - No network needed for most commands

---

## Summary

- **Git stores objects**: blobs (files), trees (directories), commits (snapshots)
- **Commits form a chain**: Each commit points to parent
- **Branches are pointers**: Point to commits
- **Staging area**: Intermediate step between working directory and repository
- **References**: Named pointers to commits (branches, tags, remotes)
- **HEAD**: Points to current branch
- **Efficient**: Content-addressable, compressed, local

---

**Next Steps:**
- Learn [Basic Git Commands](./03-basic-commands.md)
- Understand [Git Configuration](./04-git-config.md)
- Study [Add and Commit](./05-add-commit.md)
