# DP-600 — Module 2-2: Design dimensional models for analytics in Microsoft Fabric

- **Learning path:** Design and transform analytics data in Microsoft Fabric (path 2 of the DP-600T00 course)
- **Learn module:** design-dimensional-models-fabric. Units used: Describe dimensional schema types, Design fact tables, Design dimension tables, Implement slowly changing dimensions. The Introduction, Exercise, Knowledge check and Summary units are not tested here.
- **Exam link:** Domain 2, Prepare data: design and build a dimensional model — star vs snowflake, fact and dimension tables, slowly changing dimensions (2.2).
- **Format:** 16 questions, 4 options each, one correct. Correct answers: A×4, B×4, C×4, D×4. Spread by unit: schema types 4, fact tables 4, dimension tables 4, slowly changing dimensions 4.

Sources:
- Describe dimensional schema types, https://learn.microsoft.com/en-us/training/modules/design-dimensional-models-fabric/2-describe-schema-types
- Design fact tables, https://learn.microsoft.com/en-us/training/modules/design-dimensional-models-fabric/3-design-fact-tables
- Design dimension tables, https://learn.microsoft.com/en-us/training/modules/design-dimensional-models-fabric/4-design-dimension-tables
- Implement slowly changing dimensions, https://learn.microsoft.com/en-us/training/modules/design-dimensional-models-fabric/5-implement-slowly-changing-dimensions

## Questions

**Q1.** Which schema is recommended for most analytics workloads in Fabric and is a prerequisite for enterprise Power BI semantic models?
A. A snowflake schema
B. A star schema
C. A fully normalized (3NF) schema
D. A single flat table

**Q2.** You built a snowflake schema and now want a Power BI semantic model with a product hierarchy. What must you do, and why?
A. Nothing — Power BI builds hierarchies across tables automatically
B. Normalize the fact table as well
C. Create a view that joins the snowflake dimension tables back together, because Power BI hierarchies require columns from a single table
D. Convert the whole model to one flat table

**Q3.** Which table stores the numeric, aggregatable measurements of business events?
A. The fact table
B. The dimension table
C. A role-playing dimension
D. A junk dimension

**Q4.** When is a snowflake schema a reasonable choice?
A. For every analytics workload, by default
B. When you want the fewest possible joins
C. When you want to maximize Copilot accuracy
D. When a dimension is extremely large, or you need keys relating data at different levels of granularity

**Q5.** What is the single most important fact-table design decision, and when should you make it?
A. Define the grain (what one row represents) first, before identifying dimension keys and measures
B. Choose the measure data types, done last
C. Pick the table-name prefix, done first
D. Decide the number of partitions, done first

**Q6.** An order number stored directly on the fact table — describing the event without needing its own dimension table — is called what?
A. A surrogate key
B. A degenerate dimension
C. A conformed dimension
D. A semi-additive measure

**Q7.** Which fact table type creates a row when a process begins and updates it as milestones (placed, shipped, delivered) are reached, using multiple date keys?
A. A transaction fact table
B. A periodic snapshot fact table
C. An accumulating snapshot fact table
D. A factless fact table

**Q8.** An inventory level can be summed across products but not across time. What kind of measure is it?
A. Additive
B. Non-additive
C. Degenerate
D. Semi-additive

**Q9.** Why use a system-generated surrogate key as a dimension's primary key, even when a natural key exists?
A. It insulates the warehouse from source key changes, consolidates multiple sources, and supports SCD Type 2 versioning
B. It is required by T-SQL syntax
C. It stores the dimension's descriptive attributes
D. It removes the need for a fact table

**Q10.** A sales fact references the date dimension three times — order date, ship date, delivery date — using one physical table. What is this?
A. A conformed dimension
B. A role-playing dimension
C. A junk dimension
D. A snowflaked dimension

**Q11.** Several low-cardinality flags and status indicators are cluttering the fact table with foreign keys. What consolidates them into a single table with a surrogate key?
A. A conformed dimension
B. A degenerate dimension
C. A junk dimension
D. A role-playing dimension

**Q12.** Fact_Sales and Fact_Inventory both reference the same Dim_Product and Dim_Date so analysts can compare across both processes consistently. What are those shared dimensions called?
A. Role-playing dimensions
B. Junk dimensions
C. Snowflaked dimensions
D. Conformed dimensions

**Q13.** Which SCD type inserts a new row for each change — new surrogate key, start/end dates, and an is-current flag — to preserve full history?
A. Type 2
B. Type 1
C. Type 0
D. Type 3

**Q14.** A salesperson moves to a new region and you overwrite the region attribute (SCD Type 1). What happens to their past sales in reports?
A. Past sales keep the old region
B. All their past sales now appear under the new region, because Type 1 keeps no history
C. A new historical row is created automatically
D. The fact table rows are deleted

**Q15.** Which SCD type adds a column (for example CurrentRegion and PreviousRegion) to track only the current versus one prior value, losing intermediate changes?
A. Type 2
B. Type 6
C. Type 3
D. Type 0

**Q16.** What is the recommended practice when applying SCD Type 2 tracking?
A. Apply Type 2 to every attribute for safety
B. Never combine Type 2 with surrogate keys
C. Store no dates on Type 2 rows
D. Track history only on attributes the business needs it for, and use Type 1 for the rest

## Answer key

**Q1. B.** A star schema is recommended for most Fabric analytics and is a prerequisite for enterprise Power BI semantic models, giving fewer joins and an intuitive structure. A adds joins, and C and D aren't the recommended analytical design.

**Q2. C.** Power BI hierarchies require columns from a single table, so a snowflake model needs a view that joins the normalized dimension tables back together. A is false, and B and D are unnecessary or wrong.

**Q3. A.** The fact table stores the numeric, aggregatable measurements of business events. B provides descriptive context, and C and D are kinds of dimension.

**Q4. D.** Snowflaking is reasonable when a dimension is extremely large (storage outweighs query performance) or you need keys relating data at different grain levels. A, B and C describe the star schema's strengths, not reasons to snowflake.

**Q5. A.** Define the grain — what one row represents — first; it determines which dimension keys and measures belong in the table. B, C and D are minor or later decisions.

**Q6. B.** An attribute like an order number stored on the fact table, describing the event without a separate dimension, is a degenerate dimension. A is a key, C is a shared dimension, and D is a measure type.

**Q7. C.** An accumulating snapshot fact table opens a row when a process starts and updates it as milestones are reached, with multiple date keys and duration measures. A records fixed events, B records periodic state, and D has no measures.

**Q8. D.** An inventory level is semi-additive: summable across some dimensions (products) but not across time. A sums across all, B across none, and C is not a measure-additivity category.

**Q9. A.** A surrogate key insulates the warehouse from source key changes, consolidates multiple sources without conflicts, and gives each SCD Type 2 version a distinct key. B, C and D are false.

**Q10. B.** A single physical dimension referenced several times in one fact table, each as a different role, is a role-playing dimension. A is shared across fact tables, C consolidates flags, and D is a normalization style.

**Q11. C.** A junk dimension consolidates many small, low-cardinality attributes into one table with a surrogate key, cutting fact-table foreign keys. A, B and D are different dimension concepts.

**Q12. D.** A dimension shared across multiple fact tables for consistent cross-process analysis is a conformed dimension. A, B and C don't describe sharing across fact tables.

**Q13. A.** SCD Type 2 adds a new row per change — new surrogate key, start/end dates, and is-current flag — preserving full history. B overwrites, C never changes, and D adds a column for one prior value.

**Q14. B.** Type 1 overwrites with no history, so all of the salesperson's past sales now report under the new region. A, C and D describe other SCD behaviors, not Type 1.

**Q15. C.** SCD Type 3 adds a column for the previous value alongside the current one, tracking only current-vs-prior and losing intermediate changes. A keeps full history, B is the hybrid, and D never changes.

**Q16. D.** Track history (Type 2) only on attributes the business needs it for, and use Type 1 for the rest, to keep the dimension manageable. A, B and C are poor or incorrect practices.
