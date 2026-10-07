# Test repo H — Data-only repository

A valid nonempty Git repository containing documentation and CSV data, with no website entrypoint.

**Expected result: Reject · no HTML page.**

Exactly **2 commits** on main. Commit numbers are oldest first.
Synthetic history for Git Gallery testing; all content is fictional.

## Scenarios

### No selectable HTML

Page: `None`. Versions: 1, 2.

The public URL, default branch, and commit count are valid. Reject compatibility specifically because no selectable HTML page exists. Do not treat README.md as a website or invent a screenshot.

## Fixture rules

- Commit 1 contains documentation; commit 2 also adds inventory.csv.
- No HTML page should be added, including a documentation website.
- This distinguishes missing HTML from D's completely missing history.

Do not append commits: counts are part of the fixtures. The 2026-11-10 refresh intentionally replaced historical SHAs; refresh previously cached Git Gallery selections.
Queue completion, partial completion, and timeline behavior are acceptance expectations; local fixture verification alone is not a live database/worker test.
README text supplies expected answers; use screenshots and source diffs when judging AI claims.
