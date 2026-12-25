# DP-600 — Module 3-3: Optimize semantic model performance

- **Learning path:** Design and manage semantic models in Microsoft Fabric (path 3 of the DP-600T00 course)
- **Learn module:** optimize-semantic-model-performance. Units used: Use Performance analyzer to diagnose issues, Optimize DAX calculations, Reduce cardinality for better performance, Implement aggregations, Troubleshoot common performance issues. The Introduction, Exercise, Knowledge check and Summary units are not tested here.
- **Exam link:** Domain 3, Develop and manage semantic models: optimize model and query performance, reduce cardinality, and implement aggregations (3.3).
- **Format:** 20 questions, 4 options each, one correct. Correct answers: A×5, B×5, C×5, D×5. Spread by unit: Performance analyzer 4, optimize DAX 4, reduce cardinality 4, aggregations 4, troubleshoot 4.

Sources:
- Use Performance analyzer to diagnose issues, https://learn.microsoft.com/en-us/training/modules/optimize-semantic-model-performance/2-performance-analyzer
- Optimize DAX calculations, https://learn.microsoft.com/en-us/training/modules/optimize-semantic-model-performance/3-optimize-dax
- Reduce cardinality for better performance, https://learn.microsoft.com/en-us/training/modules/optimize-semantic-model-performance/4-reduce-cardinality
- Implement aggregations, https://learn.microsoft.com/en-us/training/modules/optimize-semantic-model-performance/5-implement-aggregations
- Troubleshoot common performance issues, https://learn.microsoft.com/en-us/training/modules/optimize-semantic-model-performance/6-troubleshoot

## Questions

**Q1.** Before measuring with Performance analyzer, what should you do, and why?
A. Clear the visual cache, because cached results mask the real query execution time
B. Import more data into the model
C. Delete the slowest visual
D. Disable all relationships

**Q2.** A visual shows 4,500 ms DAX query time and 300 ms visual display time. Where is the problem?
A. The visual is rendering too much — fix the visual
B. In the measure or data model, since DAX query time dominates
C. In the network only
D. In the report theme

**Q3.** Which tool separates query time into formula-engine vs storage-engine time and shows the query plan?
A. Performance analyzer
B. The Power Query editor
C. DAX Studio (Server Timings and Query Plan)
D. The Optimize ribbon's accessibility checker

**Q4.** How do you get the exact DAX query a visual sends, so you can analyze why it's slow?
A. Retype it from memory
B. Take a screenshot of the visual
C. Delete and recreate the visual
D. Expand the visual in Performance analyzer and use "Run in DAX query view" or "Copy query"

**Q5.** A year-over-year measure evaluates the same `PARALLELPERIOD` expression twice. What's the fix?
A. Store it in a `VAR` and reference it twice, so the engine evaluates it once
B. Duplicate the whole measure
C. Add a calculated column for it
D. Wrap the expression in `FILTER`

**Q6.** `CALCULATE([Total Sales], FILTER(Sales, Sales[Amount] > 1000))` is slow on a huge table. What's more efficient?
A. Nest another `CALCULATE`
B. Use a column predicate: `CALCULATE([Total Sales], Sales[Amount] > 1000)`
C. Add `KEEPFILTERS` around the `FILTER`
D. Convert it to an iterator function

**Q7.** Which rewrite of `COUNTROWS(FILTER(Sales, Sales[Amount] > 1000))` performs better?
A. `SUMX(Sales, 1)`
B. `COUNTROWS(ALL(Sales))`
C. `CALCULATE(COUNTROWS(Sales), Sales[Amount] > 1000)`
D. `FILTER(COUNTROWS(Sales), ...)`

**Q8.** A calculated column concatenates first and last name and never changes between refreshes. Where's the better place for it, and what extra benefit?
A. Keep it as a DAX measure that runs on every query
B. Leave it as a DAX calculated column; there's no better option
C. Put it in a visual-level calculation
D. Compute it in Power Query (or the SQL source) — it compresses better and reduces refresh time, since DAX calculated columns evaluate after Power Query loads

**Q9.** What is cardinality, and why does it matter to the VertiPaq engine?
A. The number of unique values in a column; fewer unique values compress better and query faster
B. The number of rows in the fact table only
C. The number of relationships in the model
D. The number of report pages

**Q10.** Reporting needs only daily granularity, but a datetime column stores millisecond precision. What reduces cardinality the most?
A. Add more measures
B. Truncate the datetime to date in Power Query before loading
C. Switch the model to DirectQuery
D. Add a calculated column of the full timestamp

**Q11.** Order numbers are stored as text like `"SO123456"`. How can you improve compression?
A. Add a longer prefix
B. Store them as free text with extra comments
C. Remove the prefix and store them as a number, so VertiPaq can use efficient value encoding instead of hash encoding
D. Mark the column as a relationship key only

**Q12.** A GUID surrogate key isn't used in any relationship, measure, or visual. What should you do?
A. Keep it, just in case
B. Convert it to a date
C. Bucket it into ranges
D. Don't import it (vertical filtering) — an unused high-cardinality column only bloats the model

**Q13.** How do aggregations speed up queries over a huge fact table?
A. The engine checks a small precomputed summary (Import) table first and returns from it when the query matches, falling through to the detail table only when needed
B. They delete the detail table
C. They convert the whole model to Import mode
D. They disable relationships

**Q14.** User-defined aggregations require what model structure?
A. A single Import table
B. A composite model — the aggregation table in Import mode, the detail table typically in DirectQuery, both related to the same dimensions
C. Direct Lake mode only
D. No relationships at all

**Q15.** What distinguishes automatic aggregations from user-defined ones?
A. They require no capacity or data-source support
B. They work only in Import mode
C. They use machine learning on the query log (7 days) to create, update, and remove aggregations by usage, requiring Premium/PPU/Fabric capacity and DirectQuery
D. They can't be combined with user-defined aggregations

**Q16.** What's the guidance for aggregations in a Direct Lake model?
A. Always add aggregations before testing
B. Direct Lake can't use aggregations
C. Aggregations replace Direct Lake
D. Direct Lake is already fast; test performance first and add aggregations only when measurement shows a clear need

**Q17.** A query is fast in DAX query view but slow in the visual. What does that tell you?
A. The issue is rendering (the visual), not the measure or model
B. The measure is the problem
C. The data-model relationships are broken
D. The capacity is offline

**Q18.** Which tool scans a model against 60+ rules to flag unused columns, high-cardinality keys, and inefficient DAX?
A. Performance analyzer
B. Best Practice Analyzer (BPA), via Fabric notebooks or Tabular Editor
C. The Power Query diagram view
D. SQL Server Management Studio

**Q19.** What's the general guideline for visuals per report page, and why?
A. Unlimited — visuals don't affect load time
B. Exactly one visual per page
C. No more than about eight, because each visual queries the model independently and more increases load time
D. Exactly 30 visuals

**Q20.** A DirectQuery report is slow. Which source-side issue should you check first?
A. The report theme
B. The number of bookmarks
C. Whether too many measures are formatted
D. Query folding failures (transformations that can't fold force slow local processing), plus slow source queries and round-trip latency

## Answer key

**Q1. A.** Clear the visual cache first, because cached results mask real query execution time. B, C and D don't give an accurate baseline.

**Q2. B.** When DAX query time dominates (4,500 ms vs 300 ms display), the bottleneck is the measure or data model, not rendering. A, C and D misread the metrics.

**Q3. C.** DAX Studio's Server Timings split formula-engine from storage-engine time, and its Query Plan shows inefficient operations. A, B and D don't expose engine-level timings.

**Q4. D.** Expand the visual in Performance analyzer and use "Run in DAX query view" or "Copy query" to get the exact query. A, B and C don't capture it.

**Q5. A.** Storing the repeated `PARALLELPERIOD` result in a `VAR` makes the engine evaluate it once, cutting query time. B, C and D don't remove the redundant evaluation.

**Q6. B.** A column predicate (`Sales[Amount] > 1000`) avoids the row-by-row `FILTER` iteration over the whole table. A, C and D keep or add iteration cost.

**Q7. C.** `CALCULATE(COUNTROWS(Sales), Sales[Amount] > 1000)` replaces the expensive `COUNTROWS(FILTER(...))` table iteration. A, B and D don't improve it.

**Q8. D.** Compute the static concatenation in Power Query (or the SQL source): it compresses better and cuts refresh time, since DAX calculated columns evaluate after Power Query loads. A, B and C keep the cost.

**Q9. A.** Cardinality is the number of unique values in a column; VertiPaq compresses column-by-column, so fewer unique values compress better and query faster. B, C and D are wrong.

**Q10. B.** Truncating the datetime to date in Power Query collapses millions of unique values to a few thousand, sharply reducing cardinality. A, C and D don't reduce it.

**Q11. C.** Storing order numbers as a number (dropping the text prefix) lets VertiPaq use efficient value encoding instead of hash encoding. A, B and D hurt or don't help compression.

**Q12. D.** An unused high-cardinality column should not be imported (vertical filtering), since it only bloats the model. A, B and C keep or transform an unneeded column.

**Q13. A.** Aggregations store precomputed summaries in an Import table the engine checks first, returning from it on a match and falling through to detail only when needed. B, C and D are false.

**Q14. B.** User-defined aggregations need a composite model: the aggregation table in Import, the detail table typically in DirectQuery, both related to the same dimensions. A, C and D don't meet the requirement.

**Q15. C.** Automatic aggregations use ML over the 7-day query log to create/update/remove aggregations by usage, requiring Premium/PPU/Fabric capacity and DirectQuery. A, B and D are false (they can coexist with user-defined ones).

**Q16. D.** Direct Lake is already fast, so test first and add aggregations only when measurement shows a clear need. A, B and C are wrong.

**Q17. A.** Fast in DAX query view but slow in the visual points to a rendering (visual) issue, not the measure or model. B, C and D don't fit that split.

**Q18. B.** Best Practice Analyzer checks a model against 60+ rules (unused columns, high-cardinality keys, inefficient DAX), via Fabric notebooks or Tabular Editor. A, C and D don't run the rule set.

**Q19. C.** Aim for no more than about eight visuals per page, because each visual queries the model independently and more visuals increase load time. A, B and D are wrong.

**Q20. D.** For a slow DirectQuery report, check query folding failures first (plus slow source queries and round-trip latency), since unfolded transformations force slow local processing. A, B and C aren't source-side causes.
