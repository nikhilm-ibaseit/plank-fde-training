---
name: pr-review
description: Run three parallel reviewers on a pull request and merge their findings
---

Run the bug-hunter, performance-reviewer, and security-reviewer agents in parallel to review a pull request.

## Steps

1. Get the diff:
   - If `$0` is provided, run `gh pr diff $0`
   - Otherwise, run `git diff main...HEAD`

2. Run all three agents in parallel, each with the diff command above

3. Merge the findings into one review:
   - Group by severity (Critical, High, Medium, Low)
   - Merge duplicates
   - Each finding must name its reviewer
   - Do not add findings of your own while merging

4. End with a verdict: APPROVE, REQUEST CHANGES, or COMMENT

Keep the review short. If a reviewer finds nothing, include that in one sentence.
