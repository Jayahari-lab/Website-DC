# GitHub Issues & Milestones Guide for AI Dev Agents

This document is the operating protocol for all AI development agents working on this project. Read and follow this guide at the start of every new chat session to keep GitHub Issues, pull requests, and Milestones accurate and up to date.

---

## Core Rule

**No untracked work.** Every meaningful change (feature, bug fix, refactor, documentation, or setup task) must correspond to a GitHub Issue. If no issue exists for the requested work, create one before writing code.

---

## Session Workflow (Mandatory)

### 1. Start of Session — Locate or Create the Issue
Before making changes:
1. **Check the target repository** (`git remote -v` or confirm `owner/repo` with the user if not yet configured).
2. **Find the active Issue**: Search open issues to see if the task already exists.
3. **Create an Issue if missing**: If the user asks for new work without an existing issue, create one immediately using the template below and assign it to the appropriate **Milestone** and **Labels**.
4. **Confirm scope & criteria**: Review the issue's acceptance criteria. If requirements are ambiguous, clarify with the user and update the issue description.
5. **Mark as active**: Add a brief comment on the issue noting work has started (and apply an in-progress label if used by the repo).

### 2. During Work — Maintain Scope & Traceability
While implementing:
1. **Stay in scope**: Only implement what the active issue specifies.
2. **Capture discovered work separately**: If you spot an unrelated bug, tech debt, or follow-up enhancement, **do not** silently bundle it into the current task. Create a new GitHub Issue for it (referencing the current issue, e.g., `Found while working on #12`) and assign it to a milestone or backlog.
3. **Reference issues in commits & PRs**:
   - Commits: include `#<issue-number>` (e.g., `feat(nav): add responsive header (#14)`).
   - Pull Requests: use closing keywords (`Closes #14`, `Fixes #14`) in the PR description.
4. **Log key decisions or blockers**: If an architectural decision changes or a blocker is hit, post a concise comment on the issue so context survives across chat sessions.

### 3. End of Session — Update, Verify, and Audit Milestones
Before concluding a task or handing off:
1. **Update checklists**: Check off completed acceptance criteria in the issue body.
2. **Post a completion summary comment** on the issue containing:
   - What was implemented/changed (with key file paths or PR link).
   - How it was verified (tests, builds, or manual checks run).
   - Any remaining follow-up items (linked to new issues if applicable).
3. **Close or update status**: Close the issue if all acceptance criteria are met and merged/completed; otherwise, update the comment with the exact current state so the next session can resume cleanly.
4. **Audit the Milestone**:
   - Check the issue's **Milestone** progress.
   - Ensure no newly created issues were left without a milestone.
   - If all issues in a milestone are closed, notify the user that the milestone is complete and ready to close (or close it if instructed).

---

## Issue Structure & Standards

### Title Format
Use a clear, imperative title with a type prefix:
- `feat: <short description>` — New feature or capability
- `fix: <short description>` — Bug fix
- `docs: <short description>` — Documentation only
- `refactor: <short description>` — Code restructuring without behavior change
- `chore: <short description>` — Tooling, config, dependencies, or maintenance

### Issue Body Template
```markdown
## Goal
<1–3 sentences explaining what needs to be done and why.>

## Acceptance Criteria
- [ ] <Specific, verifiable outcome 1>
- [ ] <Specific, verifiable outcome 2>
- [ ] <Verification step: e.g., tests/build pass>

## Out of Scope
- <Anything intentionally deferred to another issue>

## Notes / References
- <Links to designs, related issues (#XX), or technical constraints>
```

---

## Labels & Milestones

### Recommended Labels
Apply at least one **Type** label and, when relevant, a **Priority** or **Status** label:
- **Type**: `feat`, `fix`, `docs`, `refactor`, `chore`
- **Priority**: `priority:high`, `priority:medium`, `priority:low`
- **Status**: `status:in-progress`, `status:blocked`

### Milestone Discipline
- **Every issue belongs to a Milestone** (e.g., `M1: Project Setup`, `M2: Core UI`, `M3: Launch`) unless explicitly placed in `Backlog`.
- Milestones represent shippable phases or target deliverables.
- Never leave completed issues open inside a milestone, and never leave a 100%-complete milestone open without flagging it.
- If scope shifts mid-phase, move deferred issues to the next milestone and note why in a comment.

---

## Quick Agent Checklist

Run through this before finishing any task:
- [ ] Work is linked to an existing or newly created GitHub Issue (`#XX`).
- [ ] Issue has clear Acceptance Criteria, Labels, and a Milestone.
- [ ] Out-of-scope findings were logged as separate issues instead of hidden changes.
- [ ] Commits/PRs reference `#XX`.
- [ ] Issue checklists are updated and a summary comment was posted.
- [ ] Issue is closed (if complete) and the Milestone status was checked.
