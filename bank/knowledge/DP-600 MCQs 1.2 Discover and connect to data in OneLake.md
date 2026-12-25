# DP-600 — Module 1-2: Discover and connect to data in OneLake

- **Learning path:** Explore analytics data stores in Microsoft Fabric (path 1 of the DP-600T00 course)
- **Learn module:** discover-data-onelake. Units used: Understand OneLake, Browse and connect to data in OneLake, Discover streaming data in Real-Time hub. The Introduction, Exercise, Knowledge check and Summary units are not tested here.
- **Exam link:** Domain 2, Prepare data: data connections, the OneLake catalog, Real-Time hub, and ingesting or accessing data (2.1, 2.2).
- **Format:** 16 questions, 4 options each, one correct. Correct answers: A×4, B×4, C×4, D×4. The module has three short teaching units, so 16 covers it without padding.

Sources:
- Understand OneLake, https://learn.microsoft.com/en-us/training/modules/discover-data-onelake/2-understand-onelake
- Browse and connect to data in OneLake, https://learn.microsoft.com/en-us/training/modules/discover-data-onelake/3-browse-connect-onelake
- Discover streaming data in Real-Time hub, https://learn.microsoft.com/en-us/training/modules/discover-data-onelake/4-discover-streaming-data

## Questions

**Q1.** Why does OneLake remove the need for separate storage accounts in Fabric?
A. Each workspace is given its own isolated storage account automatically
B. All Fabric workloads read from and write to the same OneLake storage
C. Data must be exported to a storage account before anyone can use it
D. Only one workspace is allowed per tenant

**Q2.** In OneLake, tables use which open format, while files can be any format such as CSV, JSON, or images?
A. Delta Lake (Parquet)
B. Avro
C. ORC
D. A proprietary Fabric-only table format

**Q3.** You must continuously replicate changes from an external Azure SQL, Cosmos DB, or Snowflake database into OneLake. Which ingestion path fits?
A. Direct upload
B. A shortcut
C. Mirroring
D. A dataflow

**Q4.** Which path into OneLake uses Power Query to connect, transform, and load data?
A. Eventstreams
B. Dataflows
C. Mirroring
D. Shortcuts

**Q5.** You want OneLake to reference data sitting in Amazon S3 or Google Cloud Storage without copying it. Which path do you use?
A. Pipelines
B. Direct upload
C. Shortcuts
D. Mirroring

**Q6.** Because all Fabric data lives in OneLake, what does data discovery let you avoid?
A. Searching across separate storage accounts and requesting access to disconnected systems
B. Using any catalog or discovery tool
C. Applying any permissions to items
D. Storing tabular data in Delta format

**Q7.** What does the Explore tab of the OneLake catalog show you?
A. Every item in the tenant, regardless of your permissions
B. Only the items you personally created
C. All Fabric items you have permission to see, with metadata to help you evaluate them
D. Only streaming eventstreams and KQL tables

**Q8.** A user who has write permission on a semantic model wants to mark it **Certified**. What happens?
A. It works — any user with write permissions can certify an item
B. It is blocked — Certified can be applied only by authorized reviewers; write permission lets them Promote, not Certify
C. It works only if the item is a data item
D. It is blocked — only Microsoft can certify items

**Q9.** Which endorsement level marks an authoritative source for core business data, can be applied only by authorized reviewers, and applies to data items only?
A. Promoted
B. Certified
C. Master data
D. Verified

**Q10.** The data you found is already in the shape you need and you simply want to build a report on it. What does the module recommend?
A. Connect directly — for example build a semantic model or query the SQL analytics endpoint, with no shortcut or copy
B. Always create an internal shortcut to it first
C. Export it to CSV and re-import it into your own lakehouse
D. Mirror it into a brand-new lakehouse before reporting

**Q11.** You create an internal shortcut to another team's OneLake table, but you can't read any of its rows. What is the most likely cause?
A. Internal shortcuts require exporting the data first
B. Fabric checks your identity for internal shortcuts, so you need read access on the source
C. Shortcuts only work for external, non-Fabric sources
D. The item must be Certified before anyone can read it through a shortcut

**Q12.** How do external shortcuts (to Azure Data Lake Storage, Amazon S3, or Google Cloud Storage) authenticate?
A. With a stored cloud connection, rather than your personal credentials
B. With your personal Microsoft Entra identity, exactly like internal shortcuts
C. With no authentication at all, since the data is outside Fabric
D. By first mirroring the external data into OneLake

**Q13.** Which Fabric tool is the centralized catalog for streaming data, showing eventstreams and KQL tables that are actively running across your tenant?
A. The OneLake catalog
B. The Admin portal
C. Power BI
D. The Real-Time hub

**Q14.** Streaming data often flows into eventhouses, which hold one or more KQL databases of time-based events. Which language queries them for fast analysis?
A. T-SQL
B. DAX
C. M (Power Query)
D. Kusto Query Language (KQL)

**Q15.** Before trusting a discovered stream for production use, which signals does the Real-Time hub's Streaming data page let you check?
A. Only the stream's name
B. Only the stream's owner
C. The exact row count stored in OneLake tables
D. Whether the stream is actively receiving data and when it last updated, alongside its source, owner, workspace, endorsement, and sensitivity label

**Q16.** You discovered an eventstream and want to be alerted automatically when a condition occurs in the stream. Which capability do you use?
A. A KQL queryset, which is the only option for eventstreams
B. Mirroring the stream into a database
C. A semantic model built on the stream
D. An alert set with Fabric Activator

## Answer key

**Q1. B.** OneLake is the single storage layer built into every tenant, and all Fabric workloads read from and write to the same location, so separate storage accounts aren't needed. A and D are false, and C contradicts the read/write-in-place design.

**Q2. A.** Tables use Delta Lake (Parquet files) and any Delta/Parquet-aware tool can read them; files can be any format. B, C and D are not the table format OneLake uses.

**Q3. C.** Mirroring continuously replicates changes from external databases like Azure SQL, Cosmos DB, or Snowflake. A is a manual one-off, B references without replicating, and D is Power Query batch transform, not continuous replication.

**Q4. B.** Dataflows use Power Query to connect, transform, and load data. A handles real-time feeds, C replicates external databases, and D references data without loading it.

**Q5. C.** Shortcuts reference data in external locations such as ADLS, Amazon S3, Google Cloud Storage, or Dataverse without copying it. A and B bring copies into OneLake, and D continuously replicates rather than referencing in place.

**Q6. A.** Because all data lives in OneLake, you don't search across separate storage accounts or request access to disconnected systems. B is false (you still use catalog tools), C is unrelated, and D is a storage detail, not what discovery avoids.

**Q7. C.** The Explore tab shows all Fabric items you have permission to see, with metadata to evaluate them before opening. A is false (permissions still apply), and B and D are too narrow.

**Q8. B.** Promoted can be applied by any user with write permissions, but Certified is restricted to authorized reviewers. So write permission alone lets them Promote, not Certify. A, C and D misstate who can certify.

**Q9. C.** Master data marks an authoritative source for core business data, is restricted to authorized reviewers, and applies to data items only. A is open to write-permission users, B is a general quality signal, and D is not an endorsement level.

**Q10. A.** When data is already in the right shape, connect directly — build a semantic model or query the SQL analytics endpoint — with no shortcut or copy. Shortcuts (B) are for enriching/combining/transforming, and C and D needlessly duplicate the data.

**Q11. B.** Internal shortcuts check your identity, so you need read access on the source item; without it you see no rows. A and C are false, and D confuses endorsement with access control.

**Q12. A.** External shortcuts use a stored cloud connection instead of your personal credentials. B describes internal shortcuts, C is false, and D would be mirroring, not a shortcut.

**Q13. D.** The Real-Time hub is the centralized catalog for streaming data, showing eventstreams and KQL tables running across the tenant. A catalogs stored data, and B and C are not streaming catalogs.

**Q14. D.** Eventhouses hold KQL databases that store time-based events and support fast querying with Kusto Query Language (KQL). A, B and C are not the eventhouse query language.

**Q15. D.** The Streaming data page shows the stream name, source item, owner, workspace, endorsement, and sensitivity label, and lets you check whether it is actively receiving data and when it last updated — key for judging production readiness. A, B and C are each too narrow or wrong.

**Q16. D.** For an eventstream you can view properties, create shortcuts, or set alerts with Fabric Activator; Activator is the alerting capability. A is false (querysets are for KQL tables), and B and C don't provide stream alerts.
