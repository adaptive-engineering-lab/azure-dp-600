# DP-600 — Module 3-5: Manage the semantic model development lifecycle

- **Learning path:** Design and manage semantic models in Microsoft Fabric (path 3 of the DP-600T00 course)
- **Learn module:** manage-semantic-model-lifecycle. Units used: Create reusable Power BI assets, Manage Power BI content in version control, Manage semantic models with the XMLA endpoint, Deploy content through stages, Maintain and monitor semantic models. The Introduction, Exercise, Module assessment and Summary units are not tested here.
- **Exam link:** Domain 3, Develop and manage semantic models: reusable assets, version control, the XMLA endpoint, deployment pipelines, and refresh/monitoring across the Develop → Validate → Deploy → Monitor lifecycle (3.5). (This lifecycle content also maps to the "maintain the analytics development lifecycle" exam skill.)
- **Format:** 20 questions, 4 options each, one correct. Correct answers: A×5, B×5, C×5, D×5. Spread by unit: reusable assets 4, version control 4, XMLA endpoint 4, deploy stages 4, maintain and monitor 4.

Sources:
- Create reusable Power BI assets, https://learn.microsoft.com/en-us/training/modules/manage-semantic-model-lifecycle/2-reusable-assets
- Manage Power BI content in version control, https://learn.microsoft.com/en-us/training/modules/manage-semantic-model-lifecycle/3-power-bi-projects
- Manage semantic models with the XMLA endpoint, https://learn.microsoft.com/en-us/training/modules/manage-semantic-model-lifecycle/4-manage-models-xmla
- Deploy content through stages, https://learn.microsoft.com/en-us/training/modules/manage-semantic-model-lifecycle/5-deploy-stages
- Maintain and monitor semantic models, https://learn.microsoft.com/en-us/training/modules/manage-semantic-model-lifecycle/6-maintain-monitor

## Questions

**Q1.** How do reports consume a shared semantic model to get a single source of truth for business metrics?
A. They connect to the published model (the Power BI semantic models data source) via DirectQuery to a semantic model, so metric definitions stay consistent
B. Each report embeds its own private copy of the model
C. They import a nightly CSV snapshot
D. They email the model file between authors

**Q2.** What does a Power BI template (`.pbit`) capture?
A. The report structure plus all of its data
B. The complete structure (pages, visuals, model, queries, parameters) without the data, prompting for parameters and credentials when opened
C. Only the connection string and nothing else
D. Only the DAX measures

**Q3.** Where does each reusable asset establish consistency?
A. Both establish it only at consumption
B. Both establish it only at development
C. Templates establish consistency at the development stage; shared semantic models at the consumption stage
D. Neither establishes consistency

**Q4.** What does a Power BI data source (`.pbids`) file preserve?
A. The full report and its data
B. Every measure and visual
C. A compressed data cache
D. Only the connection information, so opening it launches Desktop with the connection preconfigured and the user only authenticates

**Q5.** Why does saving as a Power BI Project (`.pbip`) enable meaningful version control that `.pbix` doesn't?
A. It stores the model and report as plain-text files (TMDL for the model, `.pbir` JSON for the report), so diff tools show exactly what changed
B. It compresses the `.pbix` into a smaller binary
C. It encrypts the file before saving
D. It strips out all the measures

**Q6.** What does Fabric Git integration connect, and how does it sync?
A. A single report only, one-way
B. A whole Fabric workspace to an Azure DevOps or GitHub repository, syncing changes bidirectionally
C. Only lakehouses, never Power BI items
D. The local machine to a USB drive

**Q7.** What practice is recommended to catch issues before changes reach the workspace?
A. Commit directly to main with no review
B. Disable Git integration entirely
C. Use pull requests as quality gates, requiring at least one reviewer to approve before merging to main
D. Only deploy on Fridays

**Q8.** In the combined team workflow, what does the text-based `.pbip` format make possible?
A. It replaces Git
B. It stores data for offline reports
C. It eliminates the need for a workspace
D. It makes code reviews practical, because reviewers can see exactly which measures, columns, or visuals changed in a commit

**Q9.** By default, what access does the XMLA endpoint provide, and who can change it?
A. Read-only (query data and metadata); a capacity administrator can enable read-write for deploying changes and triggering refresh
B. Read-write for everyone by default
C. No access at all until a report is published
D. Write-only access

**Q10.** Which SemPy function finds orphaned foreign keys that have no matching primary key?
A. `fabric.list_tables()`
B. `fabric.list_relationship_violations()`
C. `fabric.evaluate_dax()`
D. `fabric.read_table()`

**Q11.** Which external XMLA tool compares schemas between two semantic models (for example development and production) before deployment?
A. DAX Studio
B. The Power Query editor
C. ALM Toolkit
D. The Monitoring Hub

**Q12.** When should you choose SemPy in notebooks over interactive external tools?
A. When you need real-time visual feedback on the desktop
B. When the XMLA endpoint is disabled
C. They are interchangeable in every case
D. When you need automated, repeatable validation you can run before every deployment

**Q13.** What are the default deployment pipeline stages, and what does each map to?
A. Development, Test, Production — each mapping to a separate workspace (customizable to 2–10 stages)
B. A single shared stage for all teams
C. Only Dev and Prod, with no option to add more
D. Stages that map to individual reports rather than workspaces

**Q14.** Development connects to a test database, but production must connect to the live database. How do you handle this in a pipeline?
A. Manually edit the model after every deployment
B. Configure a data source deployment rule — and set it up before the first deployment, since rules apply only during deployment
C. Use Git branches instead
D. It's impossible; build separate pipelines

**Q15.** A semantic model is validated but a report is still in progress. What does selective deployment let you do?
A. Deploy nothing until everything is ready
B. Deploy only reports, never models
C. Promote the validated semantic model while keeping the in-progress report in the development stage
D. Automatically delete the in-progress report

**Q16.** What question do deployment pipelines answer that Git integration does not?
A. "Who wrote this DAX measure?"
B. "What changed and who approved it?"
C. "What's the full commit history?"
D. "Is the right content in the right environment with the correct configuration?"

**Q17.** Your semantic model refreshes from an on-premises SQL Server. What's required that a cloud source wouldn't need?
A. A data gateway installed and configured to bridge the cloud service and the on-premises server
B. Nothing extra — it behaves exactly like a cloud source
C. A deployment pipeline
D. Read-write XMLA access

**Q18.** Your model depends on an upstream lakehouse refresh that must finish first. Why use a Data Factory pipeline with a semantic model refresh activity instead of just scheduling?
A. Pipelines refresh faster
B. The pipeline enforces sequential order (lakehouse → transform → model refresh), so the model refreshes only after upstream steps succeed, rather than relying on timing and hoping
C. Pipelines don't consume capacity
D. Scheduling can't refresh models at all

**Q19.** Where do you verify that scheduled refreshes completed and investigate failures across a workspace?
A. The Power Query editor
B. The report's visual pane
C. The Monitoring Hub in the Fabric portal
D. The `.pbip` project folder

**Q20.** Before making a schema change to a deployed model, what should you run to find downstream consumers that might break?
A. A full capacity restart
B. A scheduled refresh
C. A deployment pipeline comparison
D. Impact analysis (and use lineage view afterward to troubleshoot data freshness)

## Answer key

**Q1. A.** Reports connect to the published shared model via DirectQuery to a semantic model (the Power BI semantic models source), keeping metric definitions consistent. B, C and D defeat the single-source-of-truth goal.

**Q2. B.** A `.pbit` template captures the full structure — pages, visuals, model, queries, parameters — without data, prompting for parameters and credentials on open. A, C and D are wrong.

**Q3. C.** Templates establish consistency at the development stage; shared semantic models do so at the consumption stage. A, B and D are wrong.

**Q4. D.** A `.pbids` file preserves only connection information, so opening it launches Desktop with the connection preconfigured and the user just authenticates. A, B and C overstate its contents.

**Q5. A.** `.pbip` stores the model and report as plain text (TMDL + `.pbir` JSON), so diff tools show exactly what changed — unlike the binary `.pbix`. B, C and D are false.

**Q6. B.** Git integration connects a whole Fabric workspace to an Azure DevOps or GitHub repo and syncs bidirectionally. A, C and D misstate its scope.

**Q7. C.** Use pull requests as quality gates, requiring reviewer approval before merging to main, to catch issues before they reach the workspace. A, B and D don't.

**Q8. D.** The text-based `.pbip` format makes code reviews practical because reviewers can see exactly which measures, columns, or visuals changed. A, B and C are wrong.

**Q9. A.** The XMLA endpoint defaults to read-only (query data/metadata); a capacity administrator can enable read-write for deploying changes and triggering refresh. B, C and D are false.

**Q10. B.** `fabric.list_relationship_violations()` returns rows whose foreign keys have no matching primary key. A lists tables, C runs DAX, and D reads a table.

**Q11. C.** ALM Toolkit compares schemas between two semantic models (e.g., dev vs prod) before deployment. DAX Studio tests queries, Power Query transforms data, and the Monitoring Hub tracks refreshes.

**Q12. D.** Choose SemPy for automated, repeatable validation you can run before every deployment; external tools are for interactive feedback. A, B and C are wrong.

**Q13. A.** The default stages are Development, Test, and Production, each mapping to a separate workspace, and you can customize to 2–10 stages. B, C and D are false.

**Q14. B.** Configure a data source deployment rule, and set it up before the first deployment, since rules apply only during deployment and don't alter the source. A, C and D don't solve it cleanly.

**Q15. C.** Selective deployment lets you promote the validated semantic model while keeping the in-progress report in development. A, B and D are wrong.

**Q16. D.** Pipelines answer "Is the right content in the right environment with the correct configuration?" Git answers the change/approval/history questions (A, B, C).

**Q17. A.** An on-premises source needs a data gateway to bridge the cloud service and the on-prem server; cloud sources connect directly. B, C and D are wrong.

**Q18. B.** A Data Factory pipeline enforces sequential order (lakehouse → transform → model refresh), so the model refreshes only after upstream steps succeed, instead of relying on timing. A, C and D are false.

**Q19. C.** The Monitoring Hub in the Fabric portal shows refresh status across a workspace and lets you investigate failures. A, B and D don't.

**Q20. D.** Run impact analysis before a schema change to find downstream consumers that might break, and use lineage view afterward to troubleshoot freshness. A, B and C don't identify consumers.
