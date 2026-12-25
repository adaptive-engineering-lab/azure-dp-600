# DP-600 — Module 1-5: Get started with Real-Time Intelligence in Microsoft Fabric

- **Learning path:** Explore analytics data stores in Microsoft Fabric (path 1 of the DP-600T00 course)
- **Learn module:** get-started-kusto-fabric. Units used: What is real-time data analytics?, Real-Time Intelligence in Microsoft Fabric, Ingest and transform real-time data, Store and query real-time data, Visualize real-time data, Automate actions. The Introduction, Exercise, Module assessment and Summary units are not tested here.
- **Exam link:** Domain 2, Prepare data: Real-Time hub, ingest or access data, and query with KQL (2.1, 2.3).
- **Format:** 20 questions, 4 options each, one correct. Correct answers: A×5, B×5, C×5, D×5. Spread by unit: real-time basics 3, RTI components 4, ingest and transform 4, store and query 4, visualize 2, automate 3.

Sources:
- What is real-time data analytics?, https://learn.microsoft.com/en-us/training/modules/get-started-kusto-fabric/2-define-real-time-analytics
- Real-Time Intelligence in Microsoft Fabric, https://learn.microsoft.com/en-us/training/modules/get-started-kusto-fabric/3-describe-kusto-databases-tables
- Ingest and transform real-time data, https://learn.microsoft.com/en-us/training/modules/get-started-kusto-fabric/3a-define-real-time-hub
- Store and query real-time data, https://learn.microsoft.com/en-us/training/modules/get-started-kusto-fabric/4-write-queries-kusto-query-language
- Visualize real-time data, https://learn.microsoft.com/en-us/training/modules/get-started-kusto-fabric/4b-visualize-data
- Automate actions, https://learn.microsoft.com/en-us/training/modules/get-started-kusto-fabric/4c-activator

## Questions

**Q1.** Why is real-time analytics often described as "near real-time"?
A. Because it only runs on a daily schedule
B. Because there is always some degree of processing and network latency involved
C. Because it ignores historical data entirely
D. Because it requires a manual refresh each time

**Q2.** What is a stream?
A. A single static snapshot of a database
B. A one-time file upload
C. A sequence of events, typically ordered by the time each event occurred
D. A dashboard tile

**Q3.** Which capability of a real-time solution uses specialized systems to handle high-velocity writes and provide fast query responses?
A. Low-latency storage
B. Interactive dashboards
C. Scheduled batch ETL
D. A normalized OLTP database

**Q4.** Where does Real-Time Intelligence store data — in KQL databases designed for time-series and fast ingestion, integrated with OneLake?
A. A lakehouse Files folder
B. An Eventhouse
C. A data warehouse
D. A semantic model

**Q5.** Which component captures streaming data from sources, applies real-time transformations, and routes it to destinations?
A. Activator
B. A Real-Time Dashboard
C. An Eventstream
D. A KQL queryset

**Q6.** Which component continuously monitors streaming data against user-defined rules and thresholds and, when conditions are met, sends notifications or triggers Power Automate, pipelines, or notebooks?
A. Activator
B. An Eventhouse
C. The Real-Time hub
D. A KQL queryset

**Q7.** What is the Real-Time hub?
A. A storage engine optimized for nightly batch data
B. A central catalog to discover and manage all the data-in-motion you can access, and to subscribe to Azure and Fabric events
C. A Power BI report type
D. A T-SQL stored procedure

**Q8.** An eventstream is made up of which three main components?
A. Tables, files, and an endpoint
B. Sources, transformations (optional), and destinations
C. Facts, dimensions, and measures
D. Ingest, model, and visualize

**Q9.** Which of these is a valid destination for an eventstream?
A. A semantic model
B. A Power BI dashboard tile
C. A KQL database in an Eventhouse (alongside Lakehouse, a derived stream, Activator, or a custom endpoint)
D. A warehouse stored procedure

**Q10.** Which of the following is a supported external (non-Microsoft) eventstream source?
A. Azure Event Hubs
B. Azure IoT Hub
C. Change Data Capture from Azure SQL
D. Apache Kafka

**Q11.** You ingest data directly into a KQL database (not through an eventstream) and need to transform it after it lands. Which mechanism do you use?
A. Update policies, which run when new data is written to a table
B. Eventstream transformations
C. A Power BI measure
D. A Direct Lake refresh

**Q12.** KQL databases are optimized for which kind of data, and how do they index incoming data?
A. Normalized transactional data, indexed by primary key
B. Time-series data, indexed by ingestion time and partitioned for query performance
C. Document data, indexed by JSON path
D. Graph data, indexed by edges

**Q13.** Which KQL query returns any 10 rows from the `stock` table?
A. `SELECT TOP 10 * FROM stock`
B. `stock | limit 10 rows`
C. `stock | take 10`
D. `stock.head(10)`

**Q14.** Which KQL management command precalculates and stores summary results so later queries run faster?
A. A materialized view
B. An update policy
C. A stored function
D. A shortcut

**Q15.** A data professional who knows SQL wants to query a KQL database in an Eventhouse. What is true?
A. Only KQL is supported; SQL can't be used at all
B. You must first convert the KQL database into a warehouse
C. SQL works only through Power BI reports
D. KQL databases also support a subset of T-SQL, for example `SELECT TOP 10 * FROM stock`

**Q16.** In a Real-Time Dashboard, what drives each tile, and what is the default visualization?
A. Each tile is based on a KQL query, and the default visualization is a table you can customize
B. Each tile is a static image refreshed nightly
C. Each tile is a T-SQL stored procedure rendered as a chart
D. Each tile is a Power BI measure

**Q17.** Besides a Real-Time Dashboard, how else can you visualize KQL database data?
A. Only by exporting it to CSV
B. Only through Activator alerts
C. By creating a Power BI report from the KQL database data
D. Only inside a Spark notebook

**Q18.** Activator operates on four core concepts. Which set is correct?
A. Sources, transformations, destinations, and sinks
B. Facts, dimensions, measures, and keys
C. Tables, views, functions, and procedures
D. Events, Objects, Properties, and Rules

**Q19.** You want an email sent to a maintenance manager whenever a sensor's temperature exceeds a threshold. In Activator, what do you define?
A. A materialized view
B. An update policy
C. An eventstream destination
D. A rule that triggers an action based on an object's property values

**Q20.** When an Activator rule's condition is met, which actions can it trigger?
A. Only an email notification
B. Only a Power BI dataset refresh
C. Nothing — it only writes a log entry
D. Notifications, Power Automate workflows, or running Fabric data pipelines and notebooks

## Answer key

**Q1. B.** Real-time analytics is "near" real-time because there is always some processing and network latency. A, C and D contradict how it operates on data in motion.

**Q2. C.** A stream is a sequence of events, typically ordered by when each event occurred, flowing continuously. A, B and D are not streams.

**Q3. A.** Low-latency storage uses specialized databases/storage to handle high-velocity writes and fast queries. B presents data, and C and D are not designed for high-velocity streaming writes.

**Q4. B.** Real-Time Intelligence stores data in KQL databases within an Eventhouse — optimized for time-series and fast ingestion, and integrated with OneLake. A, C and D are other stores.

**Q5. C.** Eventstreams capture streaming data, apply real-time transformations, and route it to destinations. A acts on conditions, B visualizes, and D manages queries.

**Q6. A.** Activator monitors streams against rules/thresholds and triggers notifications, Power Automate workflows, pipelines, or notebooks. B stores, C discovers, and D queries.

**Q7. B.** The Real-Time hub is the central catalog for discovering and managing data-in-motion and subscribing to Azure and Fabric events. A, C and D misdescribe it.

**Q8. B.** An eventstream consists of sources (where data originates), optional transformations, and destinations (where processed data is sent). A, C and D are other structures.

**Q9. C.** Eventstream destinations include a KQL database in an Eventhouse, a Lakehouse, a derived stream, Activator, or a custom endpoint. A, B and D are not listed destinations.

**Q10. D.** Apache Kafka is a supported external source (with Google Cloud Pub/Sub and MQTT). A, B and C are Microsoft/Azure sources, not external ones.

**Q11. A.** When data is ingested directly into a KQL database, update policies transform it after it lands (triggered on write) — distinct from eventstream transformations that run during stream processing. B applies to eventstreams, and C and D are unrelated.

**Q12. B.** KQL databases are optimized for time-series data, indexing by ingestion time and partitioning for query performance. A, C and D describe other data/index models.

**Q13. C.** In KQL, `stock | take 10` returns any 10 rows. A is T-SQL, and B and D are not valid KQL syntax.

**Q14. A.** Materialized views precalculate and store summary results for faster queries. B transforms on write, C saves reusable logic, and D references external data.

**Q15. D.** KQL databases in Eventhouses also support a subset of T-SQL, such as `SELECT TOP 10 * FROM stock`. A, B and C are false.

**Q16. A.** Each dashboard tile is based on a KQL query, and the default visualization is a table that you can customize. B, C and D misdescribe how tiles work.

**Q17. C.** You can also create Power BI reports from KQL database data. A, B and D are not the documented alternative to Real-Time Dashboards.

**Q18. D.** Activator's four core concepts are Events, Objects, Properties, and Rules. A describes eventstreams, and B and C are warehouse/modeling concepts.

**Q19. D.** In Activator you define a rule that triggers an action based on an object's property values (e.g., email when temperature exceeds a threshold). A, B and C don't send that conditional alert.

**Q20. D.** When a rule's condition is met, Activator can send notifications, trigger Power Automate workflows, or run Fabric pipelines and notebooks. A, B and C understate its actions.
