# DP-600 — Module 2-3: Transform data using Dataflows Gen2 in Microsoft Fabric

- **Learning path:** Design and transform analytics data in Microsoft Fabric (path 2 of the DP-600T00 course)
- **Learn module:** fabric-transform-data-dataflows. Units used: Understand Dataflows Gen2, Transform data with Power Query, Optimize Dataflows Gen2 performance. The Introduction, Exercise, Knowledge check and Summary units are not tested here.
- **Exam link:** Domain 2, Prepare data: ingest and transform data with Dataflows Gen2, and optimize with query folding (2.3).
- **Format:** 16 questions, 4 options each, one correct. Correct answers: A×4, B×4, C×4, D×4. Spread by unit: understand dataflows 5, Power Query transforms 5, optimize performance 6.

Sources:
- Understand Dataflows Gen2, https://learn.microsoft.com/en-us/training/modules/fabric-transform-data-dataflows/2-understand-dataflows
- Transform data with Power Query, https://learn.microsoft.com/en-us/training/modules/fabric-transform-data-dataflows/3-transform-power-query
- Optimize Dataflows Gen2 performance, https://learn.microsoft.com/en-us/training/modules/fabric-transform-data-dataflows/4-optimize-performance

## Questions

**Q1.** Dataflows Gen2 are best described as what?
A. A Spark-based distributed compute engine
B. A low-code cloud ETL tool that uses Power Query, where each transformation is recorded as an applied step
C. A T-SQL stored-procedure framework
D. A real-time streaming ingestion service

**Q2.** You want each refresh to load only new or changed rows using a DateTime column, to cut refresh time on a large dataset. Which destination update method?
A. Replace
B. Append
C. Full reload
D. Incremental refresh

**Q3.** What happens if you don't configure a data destination for a dataflow?
A. The dataflow still runs and processes the transformations; you can use it as a source in a pipeline or from Power BI
B. The dataflow fails to publish
C. The transformed data is permanently lost
D. It automatically loads to a warehouse by default

**Q4.** Which scenario is a reason to choose Spark notebooks or T-SQL instead of a dataflow?
A. Your team prefers low-code Power Query
B. The work is simple filtering, merging, and reshaping
C. Large-scale distributed processing, or logic needing stored procedures and complex DML
D. You need the same data loaded to both a lakehouse and a warehouse

**Q5.** A dataflow loads to an Azure Data Explorer / KQL database destination. Which update method is supported?
A. Replace only
B. Incremental refresh
C. Any update method
D. Append only

**Q6.** In Power Query, which operation joins two queries on matching columns, like a SQL JOIN?
A. Merge queries
B. Append queries
C. Group by
D. Unpivot columns

**Q7.** Which Power Query operation stacks rows from two or more queries, like a SQL UNION?
A. Merge queries
B. Append queries
C. Pivot columns
D. Change data type

**Q8.** Where does Power Query record each transformation you apply, so you can reorder, rename, or modify it?
A. The Diagram view
B. The Ribbon
C. The Applied Steps list in Query settings
D. Only in the Advanced Editor

**Q9.** Every transformation you apply generates code in which language, which you can view and edit through the Advanced Editor?
A. T-SQL
B. Python
C. DAX
D. M

**Q10.** A lookup query is used only inside a merge and shouldn't be written to the destination. What's the efficient way to handle it?
A. Deselect "Enable load" on that query so it stages without loading to the destination
B. Delete the query right after the merge
C. Mark it for incremental refresh
D. Convert it into a warehouse table

**Q11.** What is query folding?
A. Caching the data preview in memory
B. Pushing transformation logic down to the data source, which executes it (for example as SQL) and returns only the results
C. Compressing the dataflow output into Parquet
D. Running steps in parallel on a Spark cluster

**Q12.** How do you tell whether a specific step folds to the data source?
A. Check the color of the step in Diagram view
B. Run the dataflow and read the row count
C. Right-click the step and look for "View Native Query" — available means it folds; grayed out means that step and all later steps run in the Power Query engine
D. Open the Advanced Editor and count the steps

**Q13.** Why might none of your steps fold when the source is a CSV file?
A. CSV files are too large to fold
B. Power Query disables folding on weekends
C. Folding requires a warehouse destination
D. Query folding is primarily for structured sources like SQL and OData; file-based sources such as CSV and Excel generally don't support it

**Q14.** Which transformation typically breaks query folding, forcing it and all later steps to run locally in the Power Query engine?
A. Filter rows (WHERE)
B. A pivot/unpivot operation, or a custom column with complex M
C. Select specific columns
D. Change data types (CAST)

**Q15.** You want to sample rows while authoring a large dataset without changing the production refresh output. What do you use?
A. Incremental refresh
B. The Replace update method
C. A preview-only step ("Enable only in previews")
D. A `Table.Buffer` call

**Q16.** Which practice best reduces how much data every later step must process?
A. Filter rows and remove unneeded columns as early as possible in the query
B. Add all custom columns as the first steps
C. Load every staging query to the destination
D. Disable the Modern Query Evaluator

## Answer key

**Q1. B.** Dataflows Gen2 are a low-code cloud ETL tool built on Power Query, where every transformation is recorded as an auditable, repeatable applied step. A, C and D describe other Fabric tools.

**Q2. D.** Incremental refresh loads only new or changed data using a DateTime column, cutting refresh time and resource use. A reloads everything, B always appends, and C is not an update method.

**Q3. A.** A destination is optional — the dataflow still runs its transformations, and you can consume it as a source in a pipeline or from Power BI. B, C and D are false.

**Q4. C.** Large-scale distributed processing and logic needing stored procedures or complex DML point to Spark notebooks or T-SQL. A, B and D are all cases where a dataflow fits well.

**Q5. D.** Azure Data Explorer and KQL database destinations support only the Append update method. A, B and C overstate what those destinations allow.

**Q6. A.** Merge queries joins two queries on matching columns, like a SQL JOIN. B is a UNION, C aggregates, and D reshapes columns to rows.

**Q7. B.** Append queries stacks rows from two or more queries, like a SQL UNION. A is a JOIN, and C and D are unrelated transformations.

**Q8. C.** The Applied Steps list in Query settings records each transformation, where you can reorder, rename, delete, or modify it. A visualizes query relationships, B holds commands, and D shows the full M script.

**Q9. D.** Every transformation generates M, a functional language you can view and edit in the Advanced Editor. A, B and C aren't Power Query's underlying language.

**Q10. A.** Deselecting "Enable load" keeps the lookup as a staging/reference query without writing it to the destination, reducing processing. B breaks the merge, and C and D don't fit a lookup query.

**Q11. B.** Query folding pushes transformation logic to the data source, which executes it (e.g., as SQL) and returns only the transformed results — faster and less network transfer. A, C and D describe other things.

**Q12. C.** Right-clicking a step and checking "View Native Query" tells you if it folds; grayed out means that step and all following steps run in the Power Query engine. A, B and D don't reveal folding.

**Q13. D.** Query folding is primarily available for structured sources like SQL and OData; file-based sources such as CSV and Excel generally don't support it. A, B and C are false.

**Q14. B.** Pivot/unpivot and custom columns with complex M typically break folding, and once folding breaks every later step runs locally — so step order matters. A, C and D are fold-friendly.

**Q15. C.** A preview-only step runs during authoring/preview but is excluded from the production refresh, so you can sample a large dataset without changing output. A, B and D don't provide authoring-only sampling.

**Q16. A.** Filtering rows and removing unneeded columns early means every subsequent step processes less data. B increases early work, C wastes processing, and D removes a performance benefit.
