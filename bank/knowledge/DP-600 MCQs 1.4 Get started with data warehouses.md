# DP-600 — Module 1-4: Get started with data warehouses in Microsoft Fabric

- **Learning path:** Explore analytics data stores in Microsoft Fabric (path 1 of the DP-600T00 course)
- **Learn module:** get-started-data-warehouse. Units used: Understand data warehouses, Understand data warehouses in Fabric, Query and transform data, Model data in a warehouse, Secure and monitor a warehouse. The Introduction, Exercise, Module assessment and Summary units are not tested here.
- **Exam link:** Domain 2, Prepare data: choose a data store, star schema for a warehouse, query with SQL, views/functions/stored procedures (2.1–2.3). Also touches warehouse security and monitoring from Domain 1.
- **Format:** 20 questions, 4 options each, one correct. Correct answers: A×5, B×5, C×5, D×5. Spread by unit: understand warehouses 4, Fabric warehouses 5, query and transform 3, model data 4, secure and monitor 4.

Sources:
- Understand data warehouses, https://learn.microsoft.com/en-us/training/modules/get-started-data-warehouse/2-understand-data-warehouse
- Understand data warehouses in Fabric, https://learn.microsoft.com/en-us/training/modules/get-started-data-warehouse/3-understand-data-warehouse-fabric
- Query and transform data, https://learn.microsoft.com/en-us/training/modules/get-started-data-warehouse/4-query-transform-data
- Model data in a warehouse, https://learn.microsoft.com/en-us/training/modules/get-started-data-warehouse/5-model-data
- Secure and monitor a warehouse, https://learn.microsoft.com/en-us/training/modules/get-started-data-warehouse/6-security-monitor

## Questions

**Q1.** Which table in a dimensional model contains the numerical values you analyze (such as sales amount) and typically has a large number of rows?
A. Dimension table
B. Fact table
C. Time dimension
D. Bridge table

**Q2.** A dimension table has an integer key the warehouse generates automatically, plus the source system's product code. What are these two keys, respectively?
A. Surrogate key and alternate key
B. Alternate key and surrogate key
C. Primary key and foreign key
D. Natural key and composite key

**Q3.** In which schema does a fact table relate directly to dimension tables that are themselves denormalized (not split into further tables)?
A. Snowflake schema
B. A normalized OLTP schema
C. Star schema
D. Galaxy schema

**Q4.** Which type of dimension tracks changes to attributes over time, such as a customer's changing address or a product's changing price?
A. Time dimension
B. Slowly changing dimension
C. Degenerate dimension
D. Role-playing dimension

**Q5.** What best describes a Fabric data warehouse's T-SQL capability?
A. Read-only SELECT queries only
B. Full transactional T-SQL — DDL and DML, including MERGE — with full ACID compliance
C. Stored procedures only, with no ad-hoc queries
D. NoSQL document operations

**Q6.** You need to INSERT and UPDATE data and CREATE tables with T-SQL. Which item do you use, and why not the other SQL item?
A. The SQL analytics endpoint, because it allows writes
B. Either one — they are identical
C. A warehouse, because the SQL analytics endpoint is read-only (no writes or DDL)
D. A lakehouse Files folder

**Q7.** You want to run ad-hoc analysis over CSV/Parquet files in external storage without first creating any tables. Which T-SQL option fits?
A. COPY INTO
B. OPENROWSET
C. CREATE TABLE AS CLONE
D. MERGE

**Q8.** Before a risky release, you want a point-in-time copy of a table for fast recovery, without duplicating storage. What do you create?
A. A full COPY INTO load into a new table
B. A zero-copy table clone, which copies metadata but references the same OneLake data files
C. A shortcut to the table
D. A semantic model of the table

**Q9.** How do you query lakehouse tables from a warehouse in a single query without copying the data?
A. Run COPY INTO to load them first
B. You can't — the data must be copied
C. Cross-database queries using three-part naming (database.schema.table)
D. Mirror the lakehouse into the warehouse

**Q10.** Which tool gives a no-code, Power Query diagram-style experience for querying warehouse data?
A. The Visual query editor
B. The SQL query editor
C. A Spark notebook
D. A KQL queryset

**Q11.** You want to save repeatable T-SQL transformation logic — such as loading staging data into final tables and applying business rules — to run on demand. Which object fits?
A. A view
B. A measure
C. A shortcut
D. A stored procedure

**Q12.** Which object encapsulates join logic, filters, and column selections into a reusable query that consumers reference like a table, giving reports a consistent shape?
A. A view
B. A stored procedure
C. A Spark table
D. A pipeline

**Q13.** Why hide staging/surrogate-key columns, rename cryptic columns, and add descriptions in the warehouse model view?
A. It is purely cosmetic and has no functional effect
B. It reduces the warehouse's storage cost
C. It reduces clutter for consumers and helps Copilot and Fabric IQ data agents interpret natural-language questions accurately
D. It is required before any T-SQL query will run

**Q14.** In a standard star schema, which cross-filter direction is recommended for fact-to-dimension relationships, and why?
A. Single direction (the dimension filters the fact table), because it keeps filter behavior predictable and performant
B. Both directions, always, to maximize flexibility
C. No filtering at all, to keep queries fast
D. A direction chosen at random per query

**Q15.** "Total Sales" is defined as a measure in the warehouse model. The business changes how revenue is calculated. What's the benefit of the measure?
A. Every report must be edited individually
B. The calculation is locked and can never change
C. Only T-SQL consumers see the updated value
D. You update the measure in one place, and it remains the single source of truth for that metric

**Q16.** A semantic model created from a Fabric warehouse uses which storage mode, and what does that mean?
A. Import mode, copying data into Power BI memory with scheduled refreshes
B. DirectQuery, issuing a T-SQL query per visual
C. Direct Lake, reading OneLake Parquet files directly so reports reflect the latest data without scheduled refreshes
D. A manual export to a .pbix file

**Q17.** A user's connection to a warehouse's SQL analytics endpoint fails. Which item permission is the minimum required just to connect?
A. ReadAll
B. ReadData
C. No permission is needed to connect
D. Read

**Q18.** Which warehouse item permission lets a user read the raw Parquet files in OneLake?
A. ReadAll
B. Read
C. ReadData
D. The Viewer workspace role

**Q19.** You must hide email addresses and account numbers from non-privileged users at query time, without changing the stored data. Which feature do you use?
A. Object-level security
B. Row-level security
C. Column-level security
D. Dynamic data masking

**Q20.** A Contributor sees a long-running query and tries to terminate it with the KILL command, but can't. Why?
A. KILL is disabled in Fabric warehouses
B. Query insights must be enabled before KILL works
C. Only Members can run KILL
D. You must be a workspace Admin to run KILL; Members, Contributors, and Viewers can only see their own queries

## Answer key

**Q1. B.** Fact tables hold the numerical data you analyze and typically have many rows. A provides descriptive context, C is a special dimension, and D is not the numeric store.

**Q2. A.** The warehouse-generated integer is the surrogate key; the source system's product code is the alternate (business/natural) key. B reverses them, and C and D misname them.

**Q3. C.** In a star schema the fact table relates directly to denormalized dimension tables. A (snowflake) normalizes dimensions into further tables, B is the transactional design warehouses avoid, and D is not the described shape.

**Q4. B.** Slowly changing dimensions track attribute changes over time, such as an address or price change. A records when events occurred, and C and D are other dimension concepts.

**Q5. B.** A Fabric warehouse provides full transactional T-SQL — DDL and DML including MERGE — with ACID compliance. A, C and D understate or misstate its capabilities.

**Q6. C.** Use a warehouse for full read/write T-SQL and DDL; the SQL analytics endpoint is read-only (no INSERT/UPDATE/DELETE/MERGE and no CREATE TABLE). A is false, B is false, and D isn't a T-SQL item.

**Q7. B.** OPENROWSET queries files directly from external storage or OneLake for ad-hoc analysis or ingestion without creating tables first. A bulk-loads into a table, C clones a table, and D merges rows.

**Q8. B.** A zero-copy table clone copies metadata while referencing the same underlying OneLake data files, so storage isn't duplicated — ideal for dev/test, recovery after a failed release, and point-in-time reporting. A duplicates data, and C and D don't snapshot the table.

**Q9. C.** Cross-database queries use three-part naming (database.schema.table) to join warehouse and lakehouse tables without copying data. A and D copy data, and B is false.

**Q10. A.** The Visual query editor provides a no-code experience similar to the Power Query online diagram view. B is the T-SQL editor, and C and D are other engines.

**Q11. D.** Stored procedures hold T-SQL logic you execute on demand for repeatable transformation tasks like loading staging into final tables. A is a saved query, B is a DAX calculation, and C references external data.

**Q12. A.** A view encapsulates join logic, filters, and column selections into a reusable query referenced like a table, giving consumers and reports a consistent shape. B runs logic on demand, and C and D are not reusable query objects of this kind.

**Q13. C.** Hiding internal objects, renaming columns, and adding descriptions reduce clutter and directly improve how Copilot and Fabric IQ data agents interpret natural-language questions. A and B are wrong, and D is false.

**Q14. A.** Single cross-filter direction (dimension filters fact) is standard for star schemas because it keeps filter behavior predictable and performant. B can cause ambiguity/performance issues, and C and D are not valid settings.

**Q15. D.** Because the measure definition lives with the data, you change it in one place and it stays the single source of truth for that metric. A, B and C each contradict how model measures work.

**Q16. C.** Semantic models from a Fabric warehouse use Direct Lake, reading OneLake Parquet files directly so reports reflect the latest data without scheduled refreshes or a separate copy. A, B and D describe other modes.

**Q17. D.** Read is the minimum item permission — it allows connecting via the SQL analytics endpoint; a connection fails without at least Read. ReadData and ReadAll grant more, and C is false.

**Q18. A.** ReadAll allows reading the raw Parquet files in OneLake. Read only permits connecting, ReadData reads tables/views, and D is a workspace role, not the item permission described.

**Q19. D.** Dynamic data masking hides sensitive values such as emails or account numbers from non-privileged users at query time without changing stored data. A, B and C restrict tables/rows/columns rather than masking values in place.

**Q20. D.** Only a workspace Admin can run KILL to terminate sessions; Members, Contributors, and Viewers can see only their own queries. A and C are false, and B is unrelated to KILL permissions.
