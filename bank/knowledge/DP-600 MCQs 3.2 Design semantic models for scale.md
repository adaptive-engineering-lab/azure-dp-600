# DP-600 — Module 3-2: Design semantic models for scale in Microsoft Fabric

- **Learning path:** Design and manage semantic models in Microsoft Fabric (path 3 of the DP-600T00 course)
- **Learn module:** design-semantic-models-scale. Units used: Choose a storage mode, Design star schema for semantic models, Design scalable calculations, Configure settings for scale. The Introduction, Exercise, Module assessment and Summary units are not tested here.
- **Exam link:** Domain 3, Develop and manage semantic models: choose a storage mode, design relationships, and configure large-scale model settings (3.1, 3.3).
- **Format:** 16 questions, 4 options each, one correct. Correct answers: A×4, B×4, C×4, D×4. Spread by unit: storage modes 4, star schema 4, scalable calculations 4, enterprise settings 4.

Sources:
- Choose a storage mode, https://learn.microsoft.com/en-us/training/modules/design-semantic-models-scale/2-storage-modes
- Design star schema for semantic models, https://learn.microsoft.com/en-us/training/modules/design-semantic-models-scale/3-implement-star-schema
- Design scalable calculations, https://learn.microsoft.com/en-us/training/modules/design-semantic-models-scale/4-calculation-patterns
- Configure settings for scale, https://learn.microsoft.com/en-us/training/modules/design-semantic-models-scale/5-enterprise-settings

## Questions

**Q1.** Which statement describes Direct Lake, the default storage mode in Fabric?
A. It reads Delta tables from OneLake into memory on demand, combining Import's speed with near-real-time freshness and no scheduled refresh
B. It copies all data into the model and needs a scheduled refresh
C. It sends every query to the source system at query time
D. It stores no data and can't be queried at all

**Q2.** When is Import mode the right choice?
A. When data lives in OneLake and you just want the default
B. When the source is outside Fabric and query performance matters more than near-real-time freshness
C. When you need zero model storage
D. When you require sub-second freshness straight from the source

**Q3.** A complex DAX query exceeds what Direct Lake can handle, and fallback is allowed. What happens?
A. The query returns an error
B. The model switches permanently to Import mode
C. The query falls back to DirectQuery against the SQL analytics endpoint — users get results, but performance may decrease
D. The report refuses to load

**Q4.** Which scenario calls for a composite model?
A. All tables are Delta tables in one lakehouse
B. You want the simplest default configuration
C. The model has only one fact table
D. You need Fabric and non-Fabric sources together — for example a Direct Lake fact table plus an Import reference table — in the same model

**Q5.** Enabling "Assume referential integrity" improves performance how, and what's the risk?
A. The engine uses INNER instead of LEFT OUTER joins (fewer rows), but if integrity is violated, rows with unmatched keys silently disappear from results
B. It copies data into memory, with no risk
C. It turns on bi-directional filtering, with no risk
D. It disables relationships entirely

**Q6.** A customer can have many accounts and an account can belong to many customers. How do you model this?
A. A single one-to-many relationship
B. A bridge table holding unique key combinations, with one-to-many relationships to both tables
C. Bi-directional filtering with no bridge table
D. A calculated column on the fact table

**Q7.** Source data arrives as a Product / Subcategory / Category snowflake. What's the recommended default in the semantic model, and where do you do it?
A. Always preserve the snowflake structure in the model
B. Flatten it inside each report visual
C. Flatten it into one denormalized dimension during data prep (lakehouse or dataflow), for simpler filter paths and better AI consumption
D. Delete the subdimension tables with no replacement

**Q8.** Order date and ship date both relate to the Date dimension. How do you use the ship-date path in a measure?
A. Make both relationships active at once
B. Use bi-directional filtering
C. Always create a second physical Date table
D. Keep one relationship active and the other inactive, then use `USERELATIONSHIP` in the measure to activate the inactive one

**Q9.** What problem do calculation groups solve?
A. They apply one calculation pattern (e.g., YTD/QTD/MTD) across many measures, avoiding measure proliferation like 50 × 3 = 150 extra measures
B. They store data at a higher grain for performance
C. They replace table relationships
D. They enforce row-level security

**Q10.** Why use a `VAR` (variable) in a DAX measure?
A. To store data permanently in the model
B. To store intermediate results, improve readability, and evaluate a repeated expression only once
C. To create a new calculated table
D. To enable bi-directional filtering

**Q11.** For summing a single column over a large fact table, which is faster, and why?
A. An iterator like `SUMX`, because it processes every row
B. Either one — they're identical in every case
C. An aggregation function like `SUM`, because the engine can use prebuilt data structures instead of a row-by-row scan
D. A calculated column added to the fact table

**Q12.** What are aggregations in a semantic model?
A. Relationships between two fact tables
B. A way to enforce referential integrity
C. Variables reused across measures
D. Summary tables storing precalculated totals at a higher grain, so queries hit the smaller table instead of scanning millions of detail rows

**Q13.** The large semantic model storage format does what, and what depends on it?
A. Removes the 10-GB limit (auto-enabled for Direct Lake) and is a prerequisite for XMLA read/write access and query scaleout
B. Enables Copilot and nothing else
C. Converts Import models into Direct Lake models
D. Is required for every report to load

**Q14.** What does enabling XMLA endpoint read/write access allow?
A. Faster report rendering only
B. External tools like Tabular Editor and DAX Studio to connect for development, debugging, and CI/CD deployment
C. Direct Lake fallback to be disabled
D. The 10-GB model limit to be removed

**Q15.** Query scaleout helps with what, and what's the caveat?
A. It speeds up a single user's query, with no caveat
B. It reduces model size, and replicas are always perfectly current
C. It distributes read queries across read-only replicas for high concurrency, but replicas sync after each refresh, so there can be a brief delay before they reflect updated data
D. It lets reports write back to the model

**Q16.** You enable OneLake integration to expose semantic model data as Delta tables. Which tables actually export?
A. All tables, including measures and calculation groups
B. Only DirectQuery tables
C. Nothing is ever exported
D. Only Import mode tables — Direct Lake, DirectQuery, measures, and calculation-group tables can't be exported (though a Direct Lake model's underlying Delta tables are already accessible)

## Answer key

**Q1. A.** Direct Lake reads Delta tables from OneLake into memory on demand, giving Import-like speed with near-real-time freshness and no scheduled refresh. B describes Import, C describes DirectQuery, and D is false.

**Q2. B.** Import fits when the source is outside Fabric and query performance outweighs near-real-time freshness. A points to Direct Lake, C to DirectQuery, and D to DirectQuery/Direct Lake.

**Q3. C.** With fallback allowed, a query Direct Lake can't run falls back to DirectQuery via the SQL analytics endpoint — results still return, but performance may drop. A describes disallow-fallback, and B and D are false.

**Q4. D.** Composite models combine Fabric and non-Fabric sources (e.g., a Direct Lake fact plus an Import reference) in one model. A, B and C don't need composite.

**Q5. A.** "Assume referential integrity" lets the engine use INNER rather than LEFT OUTER joins (fewer rows, faster), but if integrity is violated, unmatched-key rows silently vanish from results. B, C and D mischaracterize it.

**Q6. B.** A many-to-many needs a bridge table of unique key combinations, with one-to-many relationships to each side. A, C and D don't correctly resolve many-to-many.

**Q7. C.** The recommended default is to flatten the snowflake into one denormalized dimension during data prep (lakehouse/dataflow), for simpler filter paths and better AI consumption. A is the exception, and B and D are wrong.

**Q8. D.** Keep one relationship active and the other inactive, then activate the inactive one in a measure with `USERELATIONSHIP`. A, B and C aren't the right approach.

**Q9. A.** Calculation groups apply one pattern (like time intelligence) across many measures, avoiding the explosion of 50 × 3 = 150 extra measures. B, C and D describe other features.

**Q10. B.** Variables store intermediate results, improve readability, and evaluate a repeated expression only once. A, C and D are false.

**Q11. C.** For a single-column sum, an aggregation function like `SUM` is faster because the engine uses prebuilt structures rather than a row-by-row scan. A is slower, B is false, and D adds storage.

**Q12. D.** Aggregations are summary tables of precalculated higher-grain totals, so queries hit the small table instead of scanning millions of detail rows. A, B and C are different concepts.

**Q13. A.** The large semantic model storage format removes the 10-GB limit (auto-enabled for Direct Lake) and is a prerequisite for XMLA read/write and query scaleout. B, C and D are false.

**Q14. B.** XMLA read/write access lets external tools like Tabular Editor and DAX Studio connect for development, debugging, and CI/CD deployment. A, C and D are wrong.

**Q15. C.** Query scaleout distributes read queries across read-only replicas for high concurrency, but replicas sync after each refresh, so updated data can appear after a brief delay. A, B and D are false.

**Q16. D.** OneLake integration exports Import mode tables only; Direct Lake, DirectQuery, measures, and calculation-group tables can't be exported (a Direct Lake model's Delta tables are already accessible). A, B and C are wrong.
