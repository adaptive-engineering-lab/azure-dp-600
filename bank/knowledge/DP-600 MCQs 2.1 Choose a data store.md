# DP-600 — Module 2-1: Choose data stores in Microsoft Fabric

- **Learning path:** Design and transform analytics data in Microsoft Fabric (path 2 of the DP-600T00 course)
- **Learn module:** choose-data-store-fabric. Units used: Describe analytical data store options, Evaluate lakehouse capabilities, Evaluate warehouse capabilities, Evaluate eventhouse capabilities. The Introduction, Case study, Module assessment and Summary units are not tested here.
- **Exam link:** Domain 2, Prepare data: identify and choose the appropriate data store (lakehouse, warehouse, eventhouse) for a workload (2.1).
- **Format:** 16 questions, 4 options each, one correct. Correct answers: A×4, B×4, C×4, D×4. Spread by unit: data store options 4, lakehouse 4, warehouse 4, eventhouse 4.

Sources:
- Describe analytical data store options, https://learn.microsoft.com/en-us/training/modules/choose-data-store-fabric/2-describe-options
- Evaluate lakehouse capabilities, https://learn.microsoft.com/en-us/training/modules/choose-data-store-fabric/3-evaluate-lakehouse
- Evaluate warehouse capabilities, https://learn.microsoft.com/en-us/training/modules/choose-data-store-fabric/4-evaluate-warehouse
- Evaluate eventhouse capabilities, https://learn.microsoft.com/en-us/training/modules/choose-data-store-fabric/5-evaluate-eventhouse

## Questions

**Q1.** Which Fabric data store supports structured, semi-structured, and unstructured data, with Spark plus read-only T-SQL access to its tables?
A. Warehouse
B. Lakehouse
C. Eventhouse
D. SQL database in Fabric

**Q2.** A team's analysts know SQL and want to read curated tables that another team already maintains in a lakehouse. What additional requirement would justify creating a warehouse instead of reading through the lakehouse SQL analytics endpoint?
A. The team needs to maintain analytical tables with coordinated T-SQL writes
B. The team simply prefers SQL syntax
C. The data will eventually be used in a Power BI report
D. The team only needs read-only access

**Q3.** Which Fabric integration point references data in another store without duplicating it?
A. A full COPY INTO load
B. Importing the data into a semantic model
C. A shortcut
D. A staging table

**Q4.** To expose an eventhouse's KQL database tables as Delta tables to other Fabric engines, what must you do?
A. Nothing — every eventhouse table is already available through a shortcut
B. Turn on OneLake availability
C. Convert the eventhouse into a lakehouse
D. Create a warehouse on top of it

**Q5.** A team uploads JSON log files to a lakehouse's Files area and expects to query them through the SQL analytics endpoint, but can't. Why?
A. The SQL analytics endpoint is temporarily unavailable
B. The endpoint exposes read-only table data (supported Delta tables), not arbitrary raw files; the files must be transformed and registered as tables
C. Files in a lakehouse can never be queried by any engine
D. The team needs a separate warehouse license

**Q6.** A university team uses PySpark to combine CSV measurements and JSON instrument logs, and other researchers need SQL reads over the curated results. Which store best supports both needs?
A. A warehouse with only T-SQL transformations
B. An eventhouse with KQL ingestion rules
C. A lakehouse with curated Delta tables
D. Two separate stores, one per team

**Q7.** A team needs to update two related lakehouse tables together through T-SQL and proposes adding a stored procedure to the lakehouse SQL analytics endpoint. Why doesn't that meet the requirement?
A. Stored procedures aren't supported on the endpoint at all
B. The endpoint provides read-only table data and can't perform T-SQL writes to lakehouse tables
C. Stored procedures can't contain T-SQL statements
D. The lakehouse tables must be deleted first

**Q8.** Which statement about Power BI access to lakehouse tables is correct?
A. Power BI can read lakehouse data only by first exporting it to CSV
B. Power BI Direct Lake routes all table data through the SQL analytics endpoint
C. Power BI requires a warehouse in order to read lakehouse tables
D. Power BI semantic models can use Direct Lake over supported OneLake tables, without routing that table data through the SQL endpoint

**Q9.** A load updates a product dimension and related sales facts; the dimension commits but the fact load fails. Which ACID property, enforced via an explicit transaction, keeps reports from seeing that partial load?
A. Atomicity — both sets of changes commit, or neither does
B. Consistency
C. Durability
D. Isolation

**Q10.** A warehouse load wraps customer and payment inserts in one transaction, yet duplicate customer keys still enter the data. What actually addresses the gap?
A. Declare a warehouse primary key and repeat the load
B. Move the whole load into a single stored procedure
C. Validate key uniqueness before accepting the load, because Fabric warehouse doesn't enforce key constraints
D. Enable snapshot isolation on the load

**Q11.** Fabric warehouse uses which mechanism so that each transaction reads a consistent view of committed data and doesn't see others' uncommitted changes?
A. Dirty reads
B. Table locking only
C. Two-phase commit across workspaces
D. Snapshot isolation

**Q12.** A logistics team needs to join existing warehouse tables with supported lakehouse tables in the same workspace, and only needs the query results. Which approach avoids creating another stored copy?
A. Load the lakehouse rows into a new staging table
B. Load a new warehouse fact table before each query
C. Use a cross-database query through the SQL analytics endpoint
D. Copy the lakehouse tables into a new warehouse

**Q13.** An energy operator loads historical equipment logs in nightly batches; engineers need KQL text searches and time-window comparisons. What justifies evaluating an eventhouse despite the batch arrival?
A. Event-oriented searches and time-series analysis are the main task
B. Coordinated row updates across relational tables are required
C. The work is mixed-document transformation with PySpark
D. The data arrives only once per night

**Q14.** Which statement about an eventhouse is correct?
A. An eventhouse is itself a Fabric workspace
B. An eventhouse can contain only a single KQL database
C. An eventhouse replaces Eventstream for ingestion
D. An eventhouse groups one or more KQL databases as an item within a workspace, sharing compute

**Q15.** Operations retains eventhouse events for 30 days and turns on OneLake availability; finance expects to reach a year of that data through the shared Delta access. Why doesn't OneLake availability alone satisfy finance?
A. OneLake availability disables KQL queries on the database
B. Delta format can't store a year of data
C. Finance needs a separate warehouse license
D. Shared Delta access follows the source KQL database's retention policy, so only the retained 30 days are reachable — it isn't an independent archive

**Q16.** A transport team turns on OneLake availability for eventhouse data retained 30 days but needs a year of history. Which recommendation addresses the retention gap?
A. Plan an appropriate retention period, or route events to a separately retained copy such as a lakehouse
B. Use the Delta shortcut as an independent long-term archive
C. Increase the dashboard refresh frequency
D. Convert the eventhouse into a warehouse

## Answer key

**Q1. B.** A lakehouse handles structured, semi-structured, and unstructured data with Spark and read-only T-SQL over its tables. A is structured-only, C is time-series/event focused, and D is an operational store outside this module's scope.

**Q2. A.** A warehouse is justified when the team must maintain analytical tables with coordinated T-SQL writes — reading alone can go through the lakehouse SQL analytics endpoint. B, C and D are all satisfied without a warehouse.

**Q3. C.** A shortcut references data in another store without duplicating it. A and D create copies, and B imports data into a model.

**Q4. B.** Turning on OneLake availability exposes KQL database data as Delta tables to other Fabric engines; you can't assume it's already shared. A is false, and C and D aren't how eventhouse data is exposed.

**Q5. B.** The SQL analytics endpoint exposes read-only table data (supported Delta tables), not arbitrary raw files — uploading files doesn't make them SQL-queryable until they're transformed and registered as tables. A, C and D are wrong.

**Q6. C.** A lakehouse with curated Delta tables supports PySpark preparation of mixed formats and read-only SQL access to the results, serving both teams without duplication. A and B don't fit the mixed-format Spark need, and D copies data unnecessarily.

**Q7. B.** The lakehouse SQL analytics endpoint provides read-only table data; a stored procedure there can't perform T-SQL writes to lakehouse tables, so coordinated writes need a warehouse. A and C are false, and D is irrelevant.

**Q8. D.** Power BI semantic models can use Direct Lake over supported OneLake tables, and that access doesn't route table data through the SQL endpoint. A, B and C misstate Power BI's access options.

**Q9. A.** Atomicity ensures both the dimension and fact changes commit together or neither does, preventing a partially committed load. B, C and D are real ACID properties but don't describe the all-or-nothing guarantee at issue.

**Q10. C.** Fabric warehouse doesn't enforce primary-key, foreign-key, or unique constraints, so the load must validate key uniqueness before accepting it; the transaction only commits accepted changes together. A relies on unenforced constraints, and B and D don't check uniqueness.

**Q11. D.** Fabric uses snapshot isolation so each transaction reads a consistent view of committed data without seeing others' uncommitted changes. A, B and C don't describe Fabric's isolation model.

**Q12. C.** A cross-database query through the lakehouse SQL analytics endpoint (same workspace, permissions in place) returns results without a stored copy. A, B and D all materialize another copy.

**Q13. A.** Event-oriented searches and time-series comparisons justify an eventhouse even when data arrives in batches — choose by how the team investigates, not how often data arrives. B points to a warehouse, C to a lakehouse, and D is irrelevant to the choice.

**Q14. D.** An eventhouse groups one or more KQL databases as an item within a workspace and shares compute across them. A, B and C are each false.

**Q15. D.** OneLake availability provides shared Delta access that follows the source KQL database's retention policy, so only the 30 retained days are reachable — it's not an independent archive. A, B and C are wrong.

**Q16. A.** To keep a year of history, plan an appropriate retention period in the source, or route events to a separately retained copy such as a lakehouse. B misuses the shortcut, and C and D don't address retention.
