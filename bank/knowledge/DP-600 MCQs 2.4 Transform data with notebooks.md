# DP-600 — Module 2-4: Transform data using notebooks in Microsoft Fabric

- **Learning path:** Design and transform analytics data in Microsoft Fabric (path 2 of the DP-600T00 course)
- **Learn module:** fabric-transform-data-notebooks. Units used: Describe notebooks in Fabric, Shape and clean data, Combine and aggregate data, Write and size Delta tables. The Introduction, Exercise, Knowledge check and Summary units are not tested here.
- **Exam link:** Domain 2, Prepare data: transform data with Spark SQL and PySpark in notebooks, and write Delta tables (2.3).
- **Format:** 16 questions, 4 options each, one correct. Correct answers: A×4, B×4, C×4, D×4. Spread by unit: describe notebooks 4, shape and clean 4, combine and aggregate 4, write Delta tables 4.

Sources:
- Describe notebooks in Fabric, https://learn.microsoft.com/en-us/training/modules/fabric-transform-data-notebooks/2-describe-notebooks
- Shape and clean data, https://learn.microsoft.com/en-us/training/modules/fabric-transform-data-notebooks/3-shape-clean-data
- Combine and aggregate data, https://learn.microsoft.com/en-us/training/modules/fabric-transform-data-notebooks/4-combine-aggregate
- Write and size Delta tables, https://learn.microsoft.com/en-us/training/modules/fabric-transform-data-notebooks/5-write-delta-tables

## Questions

**Q1.** A Fabric notebook runs on which engine, and which languages does it support?
A. On a dedicated SQL Server; T-SQL only
B. On Apache Spark; PySpark, Spark SQL, Scala, and R
C. On Power Query; the M language only
D. On a KQL cluster; KQL only

**Q2.** You pin a default lakehouse to a notebook. What does that enable?
A. You can query the lakehouse's tables by name in Spark SQL without specifying a full path, because it sets the Hive metastore context
B. It converts the lakehouse into a warehouse
C. It disables every language except Python
D. It permanently copies the data into the notebook

**Q3.** Your notebook's default language is PySpark, but you want to run one cell in Spark SQL. What do you add?
A. A brand-new notebook
B. A CAST expression
C. The `%%sql` magic command at the top of the cell
D. A parameters cell

**Q4.** Which scenario most favors a notebook over a Dataflow Gen2?
A. A team that prefers a visual, low-code interface
B. Simple filtering and column renaming on a small table
C. A requirement to avoid writing any code
D. Complex joins and window functions over large datasets that benefit from Spark's distributed processing

**Q5.** You want to keep one row per `order_id` from a table that was loaded in repeated batches. Which approach fits?
A. `dropDuplicates(["order_id"])` in PySpark, or `ROW_NUMBER() OVER (PARTITION BY order_id ...)` filtered to 1 in Spark SQL
B. A plain `SELECT *`
C. A `GROUP BY` with no aggregate function
D. `CAST` the column to an integer

**Q6.** Which function replaces null `region` values with "Unknown" so calculations and grouping behave predictably?
A. `CAST`
B. `COALESCE(region, 'Unknown')` / `fillna({"region": "Unknown"})`
C. `ROW_NUMBER()`
D. `PIVOT`

**Q7.** In PySpark, how do you correctly filter for order year 2024 **and** amount greater than 0?
A. `filter(year == 2024 and amount > 0)` using Python's `and`
B. `filter("year=2024, amount>0")`
C. `filter((year(col("order_date")) == 2024) & (col("amount") > 0))` — parentheses around each condition and `&` for AND
D. `filter(year(col("order_date")) == 2024 || col("amount") > 0)`

**Q8.** Data loaded from a CSV arrives with amounts stored as strings, breaking math operations. What fixes it at transformation time?
A. Removing duplicate rows
B. A window function
C. A LEFT join
D. `CAST` / `.cast()` the column to the correct type, such as `DECIMAL(10,2)`

**Q9.** You inner-join `sales` to `customers` on `customer_id`. What happens to a sales row whose `customer_id` doesn't exist in `customers`?
A. It's excluded from the result
B. It's kept, with the customer columns filled in
C. The join fails with an error
D. It's duplicated for every customer

**Q10.** You need a per-customer running total while keeping every individual order row. What do you use?
A. `GROUP BY customer_id`
B. A window function: `SUM(amount) OVER (PARTITION BY customer_id ORDER BY order_date)`
C. A `HAVING` clause
D. A `PIVOT`

**Q11.** In Spark SQL, how do you filter aggregated results — for example, only regions whose total sales exceed 10,000?
A. A `WHERE` clause placed before `GROUP BY`
B. A window function
C. A `HAVING` clause after `GROUP BY` (or `.filter()` after `.agg()` in PySpark)
D. `dropDuplicates()`

**Q12.** When you pivot quarterly sales into Q1–Q4 columns, why specify the pivot values explicitly?
A. It's required, or the query errors
B. It changes which aggregate function runs
C. It converts the table to Delta format
D. It improves performance, because Spark doesn't have to scan the data first to discover the distinct values

**Q13.** Which Delta write mode adds new daily rows to an existing table without replacing it?
A. `append`
B. `overwrite`
C. `replace`
D. `pivot`

**Q14.** You need to update specific rows in a Delta table, not replace the whole table. What should you use instead of `overwrite`?
A. `VACUUM`
B. A Delta `MERGE` operation
C. `OPTIMIZE`
D. `append` mode

**Q15.** When is partitioning a Delta table appropriate?
A. Always, on every table
B. On small tables under 1 TB, partitioned by a high-cardinality column like customer ID
C. When the table exceeds roughly 1 TB and queries frequently filter on the partition column, targeting at least 1 GB per partition
D. Never, because Delta handles all sizing automatically

**Q16.** Which statement about V-Order in new Fabric workspaces is correct?
A. It's enabled by default and can't be changed
B. It automatically compacts small files
C. It enforces schema on writes
D. It's a write-time Parquet optimization for read-heavy workloads, disabled by default in new workspaces, that you can enable at the session level

## Answer key

**Q1. B.** A Fabric notebook is a web-based coding surface on Apache Spark supporting PySpark, Spark SQL, Scala, and R. A, C and D name the wrong engine and language set.

**Q2. A.** Pinning a default lakehouse sets the Hive metastore context, so Spark SQL can query its tables by name without a full path. B, C and D are false.

**Q3. C.** The `%%sql` magic command at the top of a cell runs that cell in Spark SQL even when the notebook default is PySpark. A, B and D don't switch the cell language.

**Q4. D.** Notebooks suit complex joins, window functions, and large datasets using Spark's distributed processing. A, B and C are cases where Dataflows Gen2 fit better.

**Q5. A.** `dropDuplicates(["order_id"])` (or `ROW_NUMBER()` partitioned by `order_id`, keeping row 1) keeps one row per order. B, C and D don't deduplicate by the business key.

**Q6. B.** `COALESCE` / `fillna` replaces nulls with a default like "Unknown", keeping calculations and grouping predictable. A changes type, and C and D are unrelated.

**Q7. C.** In PySpark, wrap each condition in parentheses and use `&` for AND — `(... == 2024) & (... > 0)`. A uses Python's `and` (wrong for columns), B is invalid, and D uses OR.

**Q8. D.** Casting the string column to the correct type (e.g., `DECIMAL(10,2)`) at transform time fixes broken math from CSV string values. A, B and C don't address the type mismatch.

**Q9. A.** An inner join returns only rows that match in both tables, so an unmatched sales row is excluded. B describes a left join, and C and D are wrong.

**Q10. B.** A window function (`SUM(...) OVER (PARTITION BY customer_id ORDER BY order_date)`) computes a running total while keeping every row. A collapses rows, and C and D don't produce a running total per row.

**Q11. C.** `HAVING` filters aggregated results after `GROUP BY` (or `.filter()` after `.agg()` in PySpark). A filters before aggregation, and B and D don't filter group totals.

**Q12. D.** Specifying the pivot values lets Spark skip the scan it would otherwise need to discover distinct values, improving performance. A, B and C are false.

**Q13. A.** `append` mode adds new rows to an existing Delta table. B and C replace the table, and D is not a write mode.

**Q14. B.** To update specific rows rather than replace the table, use a Delta `MERGE`. A and C maintain files, and D only adds rows.

**Q15. C.** Partition when the table exceeds ~1 TB and queries filter on the partition column, targeting ≥1 GB per partition; skip it for smaller tables. A over-partitions, B creates a small-files problem, and D is false.

**Q16. D.** V-Order is a write-time Parquet optimization for read-heavy workloads, disabled by default in new Fabric workspaces, and enabled at the session level. A, B and C describe other features or are false.
