# DP-600 — Module 1-3: Get started with lakehouses in Microsoft Fabric

- **Learning path:** Explore analytics data stores in Microsoft Fabric (path 1 of the DP-600T00 course)
- **Learn module:** get-started-lakehouses. Units used: Describe lakehouse features and capabilities, Ingest and transform data in a lakehouse, Query and analyze lakehouse data. The Introduction, Exercise, Module assessment and Summary units are not tested here.
- **Exam link:** Domain 2, Prepare data: choose a data store, ingest/access data, query with SQL and Spark (2.1, 2.3). Touches row- and column-level security from Domain 1.
- **Format:** 16 questions, 4 options each, one correct. Correct answers: A×4, B×4, C×4, D×4. The module has three short teaching units, so 16 covers it without padding.

Sources:
- Describe lakehouse features and capabilities, https://learn.microsoft.com/en-us/training/modules/get-started-lakehouses/2-fabric-lakehouse
- Ingest and transform data in a lakehouse, https://learn.microsoft.com/en-us/training/modules/get-started-lakehouses/3-work-lakehouse
- Query and analyze lakehouse data, https://learn.microsoft.com/en-us/training/modules/get-started-lakehouses/4-explore-data-lakehouse

## Questions

**Q1.** What gap do lakehouses in Microsoft Fabric bridge?
A. They replace OneLake with local disk storage
B. They bring database-like capabilities directly to the data lake, so you don't maintain separate systems for different workloads
C. They force you to choose between a data lake and a data warehouse
D. They store only unstructured files and images

**Q2.** You drop a raw CSV into a lakehouse's Files area and try to query it through the SQL analytics endpoint, but it isn't queryable. Why?
A. Data in the Files area doesn't enforce a schema and isn't directly SQL-queryable; load it into a Delta table first
B. The SQL analytics endpoint is temporarily offline
C. CSV is never supported anywhere in Fabric
D. The file must be endorsed as Certified before querying

**Q3.** A bad batch job overwrote good rows an hour ago. Which Delta Lake capability lets you query the previous version or roll back?
A. Schema enforcement
B. ACID transactions
C. Time travel, using the transaction log
D. Column-level security

**Q4.** What does each Delta Lake table consist of?
A. A single CSV file
B. Parquet data files plus a transaction log that tracks all changes
C. One JSON document per row
D. An in-memory cache that is lost on restart

**Q5.** Which Delta Lake feature validates that the data you write matches the table schema, preventing corrupt data?
A. Time travel
B. Schema enforcement
C. Shortcuts
D. Direct Lake

**Q6.** An analyst needs read-only access to one lakehouse for Power BI report development — not to the whole workspace. Following least privilege, what should you use?
A. Add them as a workspace Contributor
B. Item-level sharing of just that lakehouse
C. Make them a workspace Admin
D. Grant them the tenant administrator role

**Q7.** The SQL analytics endpoint supports which controls so you can restrict what specific users see when they query through SQL?
A. Row-level and column-level security
B. Only workspace roles
C. Capacity throttling
D. Sensitivity labels only

**Q8.** You create a new lakehouse. What is true about schemas?
A. Schemas are disabled by default
B. You must create the dbo schema manually
C. Schemas are enabled by default, and a schema named dbo is created automatically
D. Lakehouses don't support schemas at all

**Q9.** You connect to a lakehouse's SQL analytics endpoint and try to UPDATE rows in a table, but it fails. Why?
A. The endpoint only accepts SELECT statements on certain days
B. You must endorse the table as Certified first
C. The endpoint requires you to use PySpark instead
D. The SQL analytics endpoint is read-only — it queries Delta tables with T-SQL but can't modify the underlying data

**Q10.** You have a CSV in the Files area and want to create a Delta table from it without writing any code. Which option fits?
A. Select the file and choose "Load to tables" — a no-code option that supports Parquet/CSV and can append or overwrite
B. Only a Spark notebook can create a table
C. Create a shortcut to the file
D. Build a semantic model on the file

**Q11.** You want to run Spark SQL that both reads and modifies lakehouse data, directly in the Lakehouse explorer, without opening a notebook. Which tool fits?
A. The SQL analytics endpoint
B. Power BI Direct Lake
C. Lakehouse Query Explorer
D. A Data Factory pipeline

**Q12.** You create a shortcut from your lakehouse to another OneLake location but can't read the data. What does OneLake require?
A. The data to be physically copied into your lakehouse first
B. The shortcut to be Certified
C. A stored cloud connection, as used for external sources
D. You to have read permissions in the target location — OneLake uses your identity to authorize access

**Q13.** A report author who knows Power BI and Excel but not code needs to transform data before loading it into tables. Which tool fits best?
A. Dataflows Gen2, which use the Power Query interface
B. PySpark notebooks
C. The read-only SQL analytics endpoint
D. KQL querysets

**Q14.** What are the two ways Power BI can connect to lakehouse data?
A. Only by exporting the tables to CSV
B. Only through a Spark notebook
C. Query the SQL analytics endpoint, or create a semantic model that references specific lakehouse tables
D. Only through the Real-Time hub

**Q15.** When you build a report on a lakehouse semantic model, which storage mode does Power BI use by default, and what does it do?
A. Import mode, copying the data on a schedule
B. DirectQuery, translating each visual into T-SQL against the source
C. A manual local cache that you refresh yourself
D. Direct Lake, reading Delta Parquet files directly without importing or copying, so reports reflect current lakehouse data

**Q16.** To join tables across multiple lakehouses in a single Spark query, which naming form do you use?
A. A shortcut is the only possible way
B. server.database.schema.table
C. lakehouse.table
D. The four-part namespace workspace.lakehouse.schema.table

## Answer key

**Q1. B.** Lakehouses bring database-like capabilities directly to the data lake, eliminating separate systems for different workloads. C is the old either/or that lakehouses remove; A and D misdescribe them.

**Q2. A.** The Files area stores data in native format, doesn't enforce schema, and doesn't support direct SQL queries — you process files (e.g., with Spark or Dataflows) and load them into Delta tables for SQL. B, C and D are not the reason.

**Q3. C.** Delta Lake maintains a transaction log that enables time travel — querying previous versions or rolling back. A prevents bad writes, B guarantees consistency, and D restricts visibility; none recovers prior data like time travel.

**Q4. B.** Each Delta table is Parquet data files plus a transaction log tracking all changes, which is what enables ACID, time travel, and efficient updates. A, C and D are not how Delta tables are stored.

**Q5. B.** Schema enforcement validates that written data matches the table schema, preventing corruption. A recovers versions, C references external data, and D is a Power BI storage mode.

**Q6. B.** Item-level sharing grants read-only access to a specific item such as one lakehouse — ideal for analytics or report development — without workspace-wide access. A and C grant far more than needed; D is wildly over-privileged.

**Q7. A.** The SQL analytics endpoint supports row-level and column-level security to control what users see when querying through SQL. B, C and D don't provide that per-query filtering at the endpoint.

**Q8. C.** When you create a lakehouse, schemas are enabled by default and a dbo schema is created automatically; you can add more to organize tables by domain. A, B and D are false.

**Q9. D.** The SQL analytics endpoint is read-only: it queries Delta tables with T-SQL and lets you create views, functions, and security, but it can't modify the underlying data. A, B and C are not the reason.

**Q10. A.** "Load to tables" is the no-code option: select a file or folder and create a Delta table, supporting Parquet and CSV with append or overwrite. B is false (code isn't required), and C and D don't create a table from the file.

**Q11. C.** Lakehouse Query Explorer is a Spark SQL editor in the explorer that, unlike the read-only SQL analytics endpoint, can read and modify lakehouse data without a notebook. A is read-only, B is a Power BI mode, and D is an orchestration tool.

**Q12. D.** For a shortcut to another OneLake location, OneLake uses your identity to authorize access, so you must have read permissions in the target. A and B are false; C describes external (non-OneLake) shortcuts.

**Q13. A.** Dataflows Gen2 use the Power Query interface, suited to users familiar with Power BI or Excel. B needs coding, C is read-only querying (not transform-and-load), and D is for KQL streaming data.

**Q14. C.** Power BI connects either by querying the SQL analytics endpoint or by creating a semantic model that references lakehouse tables. A, B and D are not the two documented paths.

**Q15. D.** Reports on a lakehouse semantic model use Direct Lake by default, reading Delta Parquet files directly without importing or copying, so they always reflect current data. A, B and C describe other modes Power BI does not use here by default.

**Q16. D.** The four-part namespace workspace.lakehouse.schema.table lets a single Spark query join tables across lakehouses and workspaces. A is false, and B and C are not valid Fabric cross-lakehouse references.
