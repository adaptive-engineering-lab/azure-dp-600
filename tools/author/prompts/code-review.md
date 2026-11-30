# DP-600 · Authoring Prompt Addendum — Code Review Items

Append this section to the base authoring prompt (`SYSTEM_PROMPT_BASE` in
`tools/author/lib/draft.ts`).

> **Status**: Code Review is switched off for the DP-600 launch
> (`CODE_REVIEW_ENABLED` in `frontend/src/lib/features.ts`). `sql`, `kql`
> and `python` already validate. Items authored with `language: "dax"` or
> `"m"` will not validate until those values are added to
> `CodeReviewLanguage`, both `code-review.schema.json` copies, and the Shiki
> grammar list in `SnippetView.tsx`. See `specs/006-code-review-mode/spec.md`.

---

## Additional schema: code-review

```
### code-review
{
  "id": "<generate a new UUIDv4>",
  "type": "code-review",
  "domain": "<maintain-solution | prepare-data | semantic-models>",
  "topic": "<Microsoft Learn module title>",
  "difficulty": <1 | 2 | 3>,
  "tags": ["module:<slug>", "path:<lp id>", "primary-path:<lp id>", "<sub_mode>"],
  "source": "ai-generated",
  "content": {
    "sub_mode": "<find-the-bug | what-does-this-do | fill-the-blank>",
    "language": "<sql | kql | python | dax | m>",
    "snippet": "<the code block — 8 to 20 lines — escaped as a JSON string>",
    "prompt": "<one sentence — what the learner must do — ≤ 200 chars>",
    "options": {
      "A": "<option text — ≤ 240 chars>",
      "B": "<option text — ≤ 240 chars>",
      "C": "<option text — ≤ 240 chars>",
      "D": "<option text — ≤ 240 chars>"
    },
    "correct": "<A | B | C | D>",
    "explanation": "<why correct is right AND why top distractor is wrong — 2–4 sentences, no markdown>"
  }
}
```

`language` maps to the query and formula languages DP-600 tests:

| Value    | Use for                                                                      | Usual domain        |
| -------- | ---------------------------------------------------------------------------- | ------------------- |
| `sql`    | T-SQL views, functions, stored procedures, and queries on a warehouse or SQL analytics endpoint | `prepare-data`      |
| `kql`    | KQL queries over an eventhouse / KQL database                                | `prepare-data`      |
| `python` | PySpark transformations in a Fabric notebook                                 | `prepare-data`      |
| `dax`    | Measures, calculation groups, DAX queries                                    | `semantic-models` (DAX queries in "query and analyze data": `prepare-data`) |
| `m`      | Power Query steps in Dataflows Gen2                                          | `prepare-data`      |

`maintain-solution` rarely needs code. The exceptions are row-level security
role filters (DAX) and `GRANT` / `DENY` / dynamic data masking statements on a
warehouse (T-SQL); tag those `maintain-solution`.

---

## Code-review quality rules (in addition to the shared rules)

1. **One flaw only** (`find-the-bug`): introduce exactly one deliberate error.
   Do not hide two bugs — the learner should be able to reason to one
   correct answer unambiguously.

2. **One blank only** (`fill-the-blank`): use exactly one `___BLANK___`
   placeholder. Multi-blank snippets are out of scope for v1.

3. **Realistic snippets**: snippets must look like something a learner would
   actually write in Fabric or Power BI Desktop — a T-SQL view, a KQL
   query, a notebook cell, a measure, an RLS role filter. Use believable table
   and column names (`Sales`, `'Date'`, `Product[Category]`), not `Table1`.

4. **Plausible distractors**: all four options must be things a learner
   who partially understands the topic would consider. Avoid options that
   are obviously nonsensical.

5. **Snippet length**: 8–20 lines for M. DAX measures are often shorter;
   anything from 3 lines is fine if the measure is realistic. Short enough
   to read in under 30 seconds on mobile.

6. **No markdown in explanation**: plain sentences only. No code fences,
   no bold, no bullet points inside the explanation field.

7. **Escape correctly**: the `snippet` field is a JSON string. Use `\n`
   for newlines and `\"` for any double-quotes inside the snippet (M text
   literals and DAX string comparisons both use double quotes).

8. **Difficulty calibration for code-review**:
   - **Level 1**: simple recall ("what does `DIVIDE` return when the
     denominator is zero?")
   - **Level 2**: requires knowing which option fits a scenario
     (e.g. `ALL` vs `ALLSELECTED` for a percent-of-total, merge join kinds)
   - **Level 3**: exam trap — the snippet looks correct but violates a
     non-obvious rule (e.g. a variable used inside `CALCULATE` ignoring the
     new filter, a calculated column with no context transition)

---

## High-value code-review scenarios (ready to author)

Use these as starting points for `find-the-bug` and `fill-the-blank` items.
Each maps to a real exam trap. Verify behaviour against current Microsoft
Learn and DAX / Power Query documentation before shipping.

### DAX aggregation and context (semantic-models)

- `SUM ( Sales[Quantity] * Sales[Unit Price] )` — `SUM` takes one column;
  a row-by-row expression needs an iterator such as `SUMX ( Sales, ... )`
- A calculated column written as `SUM ( Sales[Amount] )` that returns the
  grand total on every row — a calculated column has row context but no
  filter context; it needs `CALCULATE` (or a measure reference) to trigger
  context transition
- `RELATED ( Product[Category] )` used directly in a measure — `RELATED`
  needs a row context, so it only works inside a calculated column or an
  iterator
- `Profit Margin = [Profit] / [Revenue]` — plain division returns Infinity
  or NaN on a zero denominator; `DIVIDE ( [Profit], [Revenue] )` returns
  BLANK (or a supplied alternate result)
- `VAR Base = [Total Sales] RETURN CALCULATE ( Base, 'Date'[Year] = 2025 )`
  — variables are evaluated once where they are defined, so the filter has
  no effect on `Base`

### CALCULATE and filter modifiers (semantic-models)

- `CALCULATE ( [Sales], Product[Color] = "Red" )` expected to intersect with
  a slicer on Color — the boolean filter replaces the existing Color filter;
  `KEEPFILTERS` is needed to intersect
- Percent of total written with `ALL ( Product )` where the requirement is
  "of what the user has selected" — `ALLSELECTED` respects outer slicers,
  `ALL` ignores them
- `CALCULATE ( [Sales], FILTER ( Sales, Sales[Region] = "West" ) )` — works,
  but filtering the whole fact table is slower than the column predicate
  `Sales[Region] = "West"` (good `what-does-this-do` / optimization item)
- A measure for the inactive ship-date relationship that omits
  `USERELATIONSHIP` — role-playing dimensions need it inside `CALCULATE`

### Time intelligence and semi-additive measures (semantic-models)

- `TOTALYTD` / `SAMEPERIODLASTYEAR` pointed at `Sales[OrderDate]` instead of
  the marked date table's date column — time intelligence needs a
  contiguous date column with one row per day and no gaps
- An inventory balance measure written as `SUM ( Inventory[Units] )` and
  shown by month — balances are semi-additive; use
  `LASTNONBLANK` / `LASTDATE` or `CLOSINGBALANCEMONTH` over the date table
- `DATEADD ( 'Date'[Date], -1, YEAR )` used on its own as a measure — it
  returns a table of dates and must sit inside `CALCULATE`

### Row-level security (maintain-solution)

- A dynamic RLS filter comparing `Users[Email] = USERNAME()` — in Power BI
  Desktop `USERNAME()` returns `DOMAIN\user`, so "View as" testing disagrees
  with the service; `USERPRINCIPALNAME()` returns the UPN in both
- A role filter placed on the fact table instead of the dimension, so it
  does not propagate to the other tables the way the requirement expects

### Power Query M (prepare-data)

- `Table.TransformColumnTypes` hard-coding a column that the source later
  renames — refresh fails with `Expression.Error: The column '…' of the
  table wasn't found`
- Day-first text dates converted with `type date` and no culture argument —
  values parse with the machine's locale; pass the culture (for example
  `"en-GB"`) to `Table.TransformColumnTypes`
- `Table.NestedJoin ( …, JoinKind.Inner )` where the requirement is to keep
  every order, including those without a matching customer —
  `JoinKind.LeftOuter`
- A merge whose key is text on one side and a whole number on the other —
  the types never compare equal, so no rows match
- `Table.Combine` (append) of two tables whose columns are spelled
  differently (`CustomerID` vs `Customer ID`) — the result has both columns,
  each half null
- `Table.Unpivot` with the month columns listed explicitly — next year's new
  month columns are silently left pivoted; `Table.UnpivotOtherColumns`
  names the columns to keep instead
- `Text.Contains ( [Name], "contoso" )` expected to match "Contoso" — M text
  comparison is case-sensitive unless `Comparer.OrdinalIgnoreCase` is passed
- An index column added before a filter step on a SQL source — the step
  breaks query folding, so the filter runs locally instead of at the source

---

## This authoring run (code-review)

```
Domain    : <domain slug>
Topic(s)  : <Microsoft Learn module titles>
Sub-mode  : <find-the-bug | what-does-this-do | fill-the-blank>
Language  : <sql | kql | python | dax | m>
Difficulty: <1 | 2 | 3>
Count     : <N items>

Existing item IDs to avoid:
< paste UUIDs >

Knowledge-bank files to use as source:
< paste relevant .md file contents >
```

---

## Maintainer checklist — code-review items

Before committing, verify:

- [ ] Snippet is realistic (looks like real T-SQL, KQL, PySpark, DAX, or M)
- [ ] `find-the-bug`: exactly one flaw, unambiguously identified by the correct option
- [ ] `fill-the-blank`: exactly one `___BLANK___`, correct option is the only valid completion
- [ ] All four options are plausible to a learner who partially knows the topic
- [ ] Explanation names the flaw, explains why it matters, and names the correct fix
- [ ] Snippet length fits the rules above
- [ ] `\n` used for newlines in the JSON string (not literal newlines)
- [ ] No markdown in `explanation` field
- [ ] Difficulty level matches the calibration guide above
- [ ] `language` field matches the actual snippet content (`sql`, `kql`, `python`, `dax` or `m`)
- [ ] Tags include the `sub_mode` value (e.g. `"find-the-bug"`)
