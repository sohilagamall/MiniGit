# MiniGit

A simplified implementation of Git built from scratch using Node.js and TypeScript.

## Why?

I wanted to understand how Git works internally instead of just using it.

This project rebuilds Git incrementally—from repository initialization to object storage, commits, branching, merging, and commit graphs—while exploring the underlying computer science concepts such as file systems, hashing, and graph theory.

## Current Progress

### Sprint 1 ✅

- [x] CLI entry point
- [x] Command parser
- [x] Command dispatcher
- [x] Initial project architecture

- [ ] Repository initialization
- [ ] Object storage
- [ ] Hashing
- [ ] Staging area
- [ ] Commits
- [ ] Branches
- [ ] Merge
- [ ] Commit graph



## Design Decisions

### DD-001
CLI is separated into:
- Parser
- Dispatcher

Reason:
Single Responsibility Principle ز
to separate parsing user input from executing commands.

---

### DD-002
Git business logic is isolated from filesystem helpers.

Filesystem helpers live in `utils/filesystem.ts`.
Git business logic lives in `git/repository.ts`.

Reason:
Business logic should not depend directly on low-level Node APIs.

### DD-005
Errors propagate upward until they reach the application entry point.
Business logic throws errors instead of printing them.

Reason:
Lower layers should not know how errors are presented to the user.