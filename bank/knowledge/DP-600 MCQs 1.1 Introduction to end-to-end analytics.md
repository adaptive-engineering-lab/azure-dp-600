# DP-600 — Module 1-1: Introduction to end-to-end analytics using Microsoft Fabric

- **Learning path:** Explore analytics data stores in Microsoft Fabric (path 1 of the DP-600T00 course)
- **Learn module:** introduction-end-analytics-use-microsoft-fabric. Units used: Explore end-to-end analytics with Microsoft Fabric, Explore data teams and Microsoft Fabric, Enable and use Microsoft Fabric. The Introduction, Module assessment and Summary units are not tested here.
- **Exam link:** Domain 2, Prepare data. This is the path's foundational overview module; it grounds Prepare data concepts (OneLake, workspaces, workloads) and introduces governance ideas developed in Domain 1.
- **Format:** 16 questions, 4 options each, one correct. Correct answers: A×4, B×4, C×4, D×4. The module has three short teaching units, so 16 covers it without padding.

Sources:
- Explore end-to-end analytics with Microsoft Fabric, https://learn.microsoft.com/en-us/training/modules/introduction-end-analytics-use-microsoft-fabric/2-explore-analytics-fabric
- Explore data teams and Microsoft Fabric, https://learn.microsoft.com/en-us/training/modules/introduction-end-analytics-use-microsoft-fabric/3-data-team
- Enable and use Microsoft Fabric, https://learn.microsoft.com/en-us/training/modules/introduction-end-analytics-use-microsoft-fabric/4-use-fabric

## Questions

**Q1.** What type of platform is Microsoft Fabric?
A. Infrastructure-as-a-service (IaaS)
B. Software-as-a-service (SaaS)
C. Platform-as-a-service (PaaS)
D. An on-premises server product you install and patch yourself

**Q2.** For tabular data, which single open format do Fabric's analytical engines write to OneLake so that every engine can interact with the data seamlessly?
A. CSV
B. XLSX
C. Delta-Parquet
D. A proprietary binary format unique to each engine

**Q3.** OneLake is built on top of which storage technology?
A. Azure Data Lake Storage Gen2
B. The Windows file system on each capacity node
C. Azure SQL Database
D. A read-only CDN cache

**Q4.** A team already keeps data in Amazon S3 and wants to use it inside Fabric without copying it, while staying in sync with the source. What should they create?
A. A nightly pipeline that copies the S3 data into a lakehouse
B. A shortcut
C. A separate workspace for each external source
D. A one-time CSV export and re-import

**Q5.** In Microsoft Fabric, what best describes a workspace?
A. A single Power BI report and its pages
B. A billing SKU with no effect on access
C. A logical container that organizes items and carries its own set of permissions
D. A physical storage region in a specific datacenter

**Q6.** Which capability provides guidance on sensitivity labels, item metadata, and data refresh status to help you analyze, monitor, and maintain data governance?
A. Git integration in workspace settings
B. Spark workload settings
C. The data lineage view
D. The OneLake catalog

**Q7.** Where is Fabric administration centralized — managing groups and permissions, configuring data sources and gateways, and monitoring usage and performance?
A. The Admin portal
B. Each individual workspace's settings page
C. The OneLake catalog
D. Power BI Desktop

**Q8.** OneLake unifies data across regions and clouds into a single logical lake. What does this let you avoid?
A. Storing data in the Delta format
B. Moving or duplicating the data between systems
C. Creating any workspaces at all
D. Connecting over the internet

**Q9.** Which role bridges data engineering and analysis by curating data assets in lakehouses, ensuring data quality, and creating semantic models in Power BI?
A. Data scientist
B. Data engineer
C. Analytics engineer
D. Tenant administrator

**Q10.** A data analyst wants Power BI to read OneLake data directly and cut down on downstream transformations. Which capability fits?
A. Import mode with a nightly scheduled refresh
B. Direct Lake mode
C. DirectQuery to an on-premises SQL Server
D. Exporting the data to Excel first

**Q11.** Which tools let data engineers ingest, transform, and load data into OneLake with automated, schedulable workflows and advanced scripting?
A. Pipelines and notebooks
B. Power BI reports and dashboards only
C. Sensitivity labels and endorsements
D. Power BI deployment pipelines

**Q12.** Fabric's integrated notebooks give data scientists support for which languages/engines to build and test machine learning models?
A. Only T-SQL
B. DAX and MDX
C. Python and Spark
D. KQL only

**Q13.** In a traditional, non-Fabric analytics workflow, why do data analysts often struggle to connect directly with the data?
A. They must perform time-consuming downstream transformations before building reports, which is slow and can lack context
B. They are never granted access to Power BI
C. OneLake makes all data read-only for analysts
D. Spark is the only engine analysts are allowed to use

**Q14.** Where do administrators enable Microsoft Fabric for the whole organization or for specific Microsoft 365 / Microsoft Entra security groups?
A. In Power BI Desktop options
B. In each end user's personal profile settings
C. In the OneLake catalog
D. In the Admin portal, under Tenant settings

**Q15.** What is the core item of the Fabric IQ workload — the artifact that defines your business concepts, relationships, and rules so AI agents can reason in business language rather than raw table schemas?
A. A semantic model
B. A lakehouse
C. A Power BI dashboard
D. An ontology

**Q16.** A new tenant is rolled out and an admin is asked about Copilot's default state in Fabric. Which statement is correct?
A. Copilot is disabled and only Microsoft can enable it
B. Copilot is enabled and cannot be turned off by anyone
C. Copilot is disabled and each user must enable it individually
D. Copilot is enabled by default, and admins can disable it in Admin portal > Tenant settings or scope it to specific security groups or capacities

## Answer key

**Q1. B.** Fabric is a unified software-as-a-service (SaaS) platform where all data is stored in one open format in OneLake. A, C and D describe other delivery models; Fabric is specifically SaaS, so there is no infrastructure for you to provision or patch.

**Q2. C.** For tabular data the analytical engines write delta-parquet, and all engines interact with that format seamlessly. OneLake also supports CSV and JSON for other data, but the shared tabular format the engines standardize on is delta-parquet. B is not a Fabric storage format, and D is the opposite of Fabric's single-open-format design.

**Q3. A.** OneLake is built on Azure Data Lake Storage Gen2 and supports Delta, Parquet, CSV and JSON. B, C and D are not what OneLake is built on.

**Q4. B.** Shortcuts reference files or storage locations in OneLake or external sources such as ADLS, Amazon S3 or Dataverse, giving access without copying and keeping Fabric in sync with the source. A and D copy the data (defeating the goal and risking drift); C does not address accessing the external data.

**Q5. C.** Workspaces are logical containers that organize data, reports and other items, each with its own permissions for access control and collaboration. A and D are too narrow or wrong; B is false because a workspace's roles directly govern access.

**Q6. D.** The OneLake catalog helps you analyze, monitor and maintain governance, giving guidance on sensitivity labels, item metadata and data refresh status. A and B are workspace/compute settings; C visualizes data flow and dependencies, not governance status.

**Q7. A.** Fabric administration is centralized in the Admin portal, where you manage groups and permissions, configure data sources and gateways, and monitor usage and performance. B governs a single workspace; C is for discovering data; D authors content.

**Q8. B.** OneLake unifies data across regions and clouds into a single logical lake without moving or duplicating it. A is false (Delta is supported but not required for every format), C is false (workspaces are still how you access data), and D is false because the platform is reached over the internet.

**Q9. C.** Analytics engineers bridge data engineering and analysis: they curate lakehouse data assets, ensure quality, enable self-service, and build semantic models in Power BI. A builds ML models, B ingests and transforms raw data, and D is an administrative role, not an analytics-engineering one.

**Q10. B.** Direct Lake mode lets analysts connect Power BI directly to OneLake, reducing the need for downstream transformations. A and C still add a copy or an extra hop, and D abandons the governed data entirely.

**Q11. A.** Data engineers use Pipelines (which automate workflows and support scheduling) and Notebooks (advanced scripting) to ingest, transform and load into OneLake. B and C are not ingestion tools, and D is a Power BI lifecycle feature, not a data-engineering ingest tool.

**Q12. C.** Integrated notebooks support Python and Spark, which data scientists use to build and test ML models, with integration to Azure Machine Learning for deployment. A, B and D each omit the languages the module names for data science.

**Q13. A.** The module states that analysts often need time-consuming downstream transformations before creating Power BI reports, which can lack context and makes it harder to connect with the data. B, C and D are not challenges the module describes.

**Q14. D.** Admins enable Fabric in the Admin portal under Tenant settings, for the whole organization or specific Microsoft 365 / Entra security groups, and can delegate at the capacity level. A, B and C are not where tenant enablement happens.

**Q15. D.** The ontology is the core item of Fabric IQ; it defines business concepts, relationships and rules so agents reason in business language rather than raw schemas. A, B and C are Fabric items but not the Fabric IQ core item.

**Q16. D.** Copilot in Fabric is enabled by default, and administrators can disable it in Admin portal > Tenant settings or control access for specific security groups or at the capacity level. A, B and C all misstate either the default or who can change it.
