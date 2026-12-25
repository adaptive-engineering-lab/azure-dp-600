# DP-600 — Module 2-5: Transform data using T-SQL in Microsoft Fabric

- **Learning path:** Design and transform analytics data in Microsoft Fabric (path 2 of the DP-600T00 course)
- **Learn module:** fabric-transform-data-tsql. Units used: Transform data with T-SQL queries, Create views for reusable logic, Build stored procedures, Implement dimensional tables. The Introduction, Exercise, Knowledge check and Summary units are not tested here.
- **Exam link:** Domain 2, Prepare data: transform warehouse data with T-SQL, views, stored procedures, and load fact/dimension tables (2.2, 2.3).
- **Format:** 16 questions, 4 options each, one correct. Correct answers: A×4, B×4, C×4, D×4. Spread by unit: T-SQL queries 4, views 4, stored procedures 4, dimensional tables 4.

Sources:
- Transform data with T-SQL queries, https://learn.microsoft.com/en-us/training/modules/fabric-transform-data-tsql/2-transform-queries
- Create views for reusable logic, https://learn.microsoft.com/en-us/training/modules/fabric-transform-data-tsql/3-create-views
- Build stored procedures, https://learn.microsoft.com/en-us/training/modules/fabric-transform-data-tsql/4-build-stored-procedures
- Implement dimensional tables, https://learn.microsoft.com/en-us/training/modules/fabric-transform-data-tsql/5-implement-dimensional-tables

## Questions

**Q1.** You want only regions whose total sales exceed 50,000. Where does that filter belong?
A. In a HAVING clause, which filters groups after aggregation (WHERE filters rows before grouping)
B. In a WHERE clause placed after GROUP BY
C. In the SELECT list
D. In an ORDER BY clause

**Q2.** You run a CREATE TABLE AS SELECT (CTAS) nightly with the same table name. What happens on the second run?
A. It refreshes the existing table in place
B. It fails, because CTAS creates a new table and can't recreate one that already exists
C. It appends the new rows to the table
D. It silently does nothing

**Q3.** You need a running total per customer while keeping every individual order row. What do you use?
A. GROUP BY customer_id
B. A HAVING clause
C. A window function: `SUM(amount) OVER (PARTITION BY customer_id ORDER BY order_date)`
D. A CTAS statement

**Q4.** Which function returns the first non-null value from a list, so you can fall back from `shipping_address` to `billing_address`?
A. CAST
B. ROW_NUMBER
C. ISNULL (it accepts only one replacement value)
D. COALESCE

**Q5.** Which statement about a warehouse view is correct?
A. A view is a stored SELECT that holds no data of its own and reflects the current source tables when queried
B. A view stores a physical copy of its results
C. A view always runs faster than a table
D. A view removes consumers' permissions on the underlying tables

**Q6.** A view exposes only selected columns to analysts. What is true about its security effect?
A. It grants analysts administrator rights
B. It can expose selected columns or filtered rows, but it doesn't remove permissions consumers already have on the underlying tables
C. It encrypts the underlying tables
D. It blocks all access to the warehouse

**Q7.** You ALTER a view to add `subcategory` to its GROUP BY. Why might this break dependent reports?
A. ALTER VIEW deletes the underlying tables
B. Views can't be altered once created
C. The result now has one row per month, category, and subcategory instead of per month and category — changing the grain reports depend on
D. It converts the view into a table

**Q8.** A report tolerates yesterday's data but reruns the same expensive transformation all day. What's the stronger choice, and why?
A. A view, because it always recomputes from source
B. A view, because it needs no refresh process
C. Neither — use a window function instead
D. A refreshed table, because it reuses stored results instead of recomputing — though you must verify it actually performs better and add a refresh process

**Q9.** What can a stored procedure do that a view cannot?
A. Contain write operations (INSERT/UPDATE/DELETE/CREATE TABLE), accept parameters, run multi-step logic, and handle errors with TRY...CATCH
B. Reflect the current state of source tables
C. Be queried with SELECT *
D. Hide complex joins behind a simple name

**Q10.** A refresh procedure deletes a month's rows and then inserts fresh ones. Why wrap both in a transaction?
A. To make the procedure run faster
B. So the delete and insert are one unit of work — if the insert fails, rollback preserves the previously committed rows instead of leaving the month empty
C. Because DELETE isn't allowed outside a transaction
D. To avoid having to use parameters

**Q11.** Why is a full-rebuild (delete-all-and-reload) unsuitable for a dimension with generated surrogate keys that existing fact rows reference?
A. Full refresh is never allowed in Fabric
B. It is always slower than an incremental load
C. Recreating the dimension rows can assign new surrogate keys, breaking the fact rows that referenced the old keys
D. It requires a MERGE statement to run

**Q12.** An incremental load uses a source `modified_date` as a watermark. When should you update the saved watermark?
A. Before the load starts
B. Never — the watermark is fixed
C. Halfway through the load
D. Only after a successful load, so a failed run's changes stay eligible for the next attempt

**Q13.** Which statement about an IDENTITY surrogate key in a Fabric warehouse is correct?
A. It must be the `bigint` data type, you can't set a seed or increment, and generated values are unique but not necessarily sequential (gaps can occur)
B. It must be an `int` with a seed of 1 and increment of 1
C. It guarantees gap-free sequential values
D. It is automatically enforced as a primary key

**Q14.** How do primary and foreign key constraints behave in a Fabric warehouse?
A. They are fully enforced at the engine level
B. They can only be declared `NOT ENFORCED` (PK/UNIQUE also `NONCLUSTERED`) and added via `ALTER TABLE`, so your load logic remains responsible for referential integrity
C. They can't be declared at all
D. They are enforced only on dimension tables

**Q15.** You load facts by joining to the dimension on `is_current = 1`, but a historical report changes after a customer moves region. Why?
A. The fact table was deleted
B. `is_current` joins are invalid T-SQL
C. `is_current = 1` links the sale to the customer's current version, not the version in effect at the time of the sale; as-of-event reporting must match the row whose effective interval contains the order date
D. The surrogate keys changed during the load

**Q16.** You want to test a risky transformation without endangering the production fact table and without copying all the data. What do you create?
A. A brand-new warehouse
B. A view over the fact table
C. A full `INSERT ... SELECT` copy
D. A zero-copy table clone (`CREATE TABLE ... AS CLONE OF ...`), which shares data files initially and isolates changes from the source

## Answer key

**Q1. A.** HAVING filters groups after aggregation, whereas WHERE filters individual rows before grouping — so a group-total threshold goes in HAVING. B, C and D can't filter aggregated group totals.

**Q2. B.** CTAS creates and populates a new table in one statement; rerunning it with an existing table name fails. For recurring refreshes, use a stored procedure instead. A, C and D misdescribe CTAS.

**Q3. C.** A window function like `SUM(...) OVER (PARTITION BY customer_id ORDER BY order_date)` computes a running total while keeping every row. A collapses rows, B filters groups, and D persists a table.

**Q4. D.** COALESCE returns the first non-null value from a list of expressions. ISNULL (C) takes only a single replacement value, and A and B are unrelated.

**Q5. A.** A view is a stored SELECT that holds no data and reflects the current source tables each time it's queried. B, C and D are false.

**Q6. B.** A view can expose selected columns or filtered rows, but it doesn't remove permissions consumers already hold on the underlying tables. A, C and D misstate its security effect.

**Q7. C.** Adding subcategory to the GROUP BY changes the view's grain to one row per month, category, and subcategory, which can break reports expecting one row per category. A, B and D are false.

**Q8. D.** When a report tolerates stale data but reruns an expensive transformation repeatedly, a refreshed table reuses stored results — but you should confirm it's actually faster and add a refresh process. A and B keep recomputing, and C doesn't address the tradeoff.

**Q9. A.** Stored procedures add write operations, parameters, multi-step logic, and TRY...CATCH error handling beyond what a view offers. B, C and D are things a view already does.

**Q10. B.** Wrapping the delete and insert in a transaction makes them one unit of work: if the insert fails, rollback preserves the previously committed rows rather than leaving the month empty. A, C and D are wrong.

**Q11. C.** A full rebuild can assign new surrogate keys to dimension rows, breaking the fact rows that referenced the old keys — so an update pattern that preserves keys is needed. A, B and D are false.

**Q12. D.** Update the saved watermark only after a successful load, so a failed run's changed rows remain eligible for the next attempt. A, B and C risk skipping unprocessed changes.

**Q13. A.** A Fabric warehouse IDENTITY surrogate key must be `bigint`, can't take a seed or increment, and produces unique but not necessarily sequential values (gaps occur). B, C and D are false.

**Q14. B.** Fabric warehouses don't enforce key constraints; you declare them `NOT ENFORCED` (PK/UNIQUE also `NONCLUSTERED`) via `ALTER TABLE`, so load logic owns referential integrity. A, C and D misstate this.

**Q15. C.** Joining on `is_current = 1` attaches the sale to the customer's current version, not the version in effect at sale time; as-of-event reporting must match the row whose effective interval contains the order date. A, B and D are wrong.

**Q16. D.** A zero-copy table clone (`CREATE TABLE ... AS CLONE OF ...`) shares the source's data files initially and isolates later changes, letting you test safely without copying data. A, B and C don't provide an isolated point-in-time copy cheaply.
