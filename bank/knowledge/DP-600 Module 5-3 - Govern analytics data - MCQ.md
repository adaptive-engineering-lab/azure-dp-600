# DP-600 — Module 5-3: Govern analytics data in Microsoft Fabric

- **Learning path:** Secure and govern analytics data in Microsoft Fabric (path 5 of the DP-600T00 course)
- **Learn module:** fabric-govern-analytics-data. Units used: Introduction, Classify and protect data in Microsoft Fabric, Endorse and document data assets, Monitor and manage governance, Summary. The exercise unit is hands-on only and the knowledge check was not opened, so neither is tested here.
- **Exam link:** Domain 1, Implement security and governance: apply sensitivity labels to items (1.4) and endorse items (1.5). The OneLake catalog questions also touch discovering data with the OneLake catalog (2.2).
- **Format:** 16 questions, 4 options each, one correct. Correct answers: A×4, B×4, C×4, D×4. The module has three short teaching units, so 16 covers it without padding. Spread by unit: classify and protect 5, endorse and document 5, monitor and manage 6.

Sources:
- Introduction, https://learn.microsoft.com/en-us/training/modules/fabric-govern-analytics-data/1-introduction
- Classify and protect data in Microsoft Fabric, https://learn.microsoft.com/en-us/training/modules/fabric-govern-analytics-data/2-classify-protect
- Endorse and document data assets, https://learn.microsoft.com/en-us/training/modules/fabric-govern-analytics-data/3-endorse-document
- Monitor and manage governance, https://learn.microsoft.com/en-us/training/modules/fabric-govern-analytics-data/4-govern-ai
- Summary, https://learn.microsoft.com/en-us/training/modules/fabric-govern-analytics-data/7-summary

## Questions

**Q1.** A lakehouse holds employee salary data in a workspace where anyone with Viewer access can export it. Which feature makes the sensitivity visible before someone opens or exports it, and can restrict who opens it?
A. A Promoted endorsement on the lakehouse
B. A domain assignment for the workspace
C. A lineage view of the lakehouse
D. A sensitivity label with a protection policy

**Q2.** You apply a sensitivity label to a lakehouse at ingestion. What happens to the warehouse or SQL analytics endpoint, semantic model and reports built from it?
A. Nothing happens to them, so each must be labeled by hand
B. The label flows to them automatically through inheritance
C. Only the reports built from the lakehouse inherit the label
D. They are blocked until their owners relabel them

**Q3.** A report that carries a sensitivity label is exported. What does the module say about the label?
A. It travels with the data through supported paths such as Excel, PDF, PowerPoint and Power BI Desktop files
B. It is removed on export, so the file can be shared freely
C. It stays on the Fabric item and never reaches the exported file
D. It travels only with Power BI Desktop files

**Q4.** Your organization's security team has not set up sensitivity labels yet. What can you do in the meantime, and what is the limit?
A. Use endorsement badges, which control who can open each item
B. Create the sensitivity labels yourself in the workspace settings
C. Use clear item descriptions, workspace naming conventions and tags, which make sensitivity visible but enforce no access controls
D. Wait, because nothing else can signal sensitivity

**Q5.** A team skips labeling a lakehouse because it holds only exploratory data. What does the module say?
A. That is fine, since labels are only for production data
B. Even exploratory data benefits from a baseline label, because an unlabeled item tells consumers nothing about its sensitivity
C. Exploratory items pick up a label from their workspace, so none is needed
D. The team should mark the lakehouse as Promoted instead

**Q6.** A team member with write permission on a semantic model wants to mark it as tested and ready for team use. What can they apply themselves?
A. Certified, because any user with write permission can certify
B. Master data, because it applies to semantic models
C. Nothing, because every endorsement level needs an authorized reviewer
D. Promoted, while Certified and Master data are for authorized reviewers only

**Q7.** Master data endorsement is limited to which items?
A. Any Fabric or Power BI item except dashboards
B. Only items that already carry a sensitivity label
C. Items that contain data, such as lakehouses and semantic models
D. Only items inside a workspace that has a domain

**Q8.** In a well-governed environment, what does an item with no endorsement signal?
A. That it is understood to be personal, experimental or not yet reviewed
B. That it is blocked from catalog searches
C. That it has failed certification
D. That it is hidden from users without a sensitivity label

**Q9.** Which metadata groups workspaces into business areas such as Sales, Finance or Operations, and sets ownership boundaries?
A. Tags
B. Descriptions
C. Lineage
D. Domains

**Q10.** A consumer wants to check whether a semantic model is built on trusted sources by tracing where its data comes from. Which metadata helps?
A. A description of the item
B. A tag such as fiscal year
C. Lineage
D. A domain assignment

**Q11.** Which part of the OneLake catalog highlights governance gaps, such as items without descriptions or missing sensitivity labels, and offers recommended actions to close them?
A. The Govern section
B. The Secure section
C. The endorsement settings
D. The item's lineage view

**Q12.** A Fabric admin and a data owner both open the Govern section. How do their views differ?
A. They see the same tenant-wide insights, refreshed hourly
B. The admin sees tenant-wide insights refreshed daily from admin monitoring storage, while the owner sees insights for the items they own, refreshed when they open the section
C. The owner sees tenant-wide insights, while the admin sees only the admin's own items
D. Only admins can open the Govern section

**Q13.** The Govern section lists several gaps. Which one leaves sensitive data unprotected?
A. Items without descriptions
B. Unendorsed production data
C. Items without sensitivity labels
D. Reports with stale data

**Q14.** Which capability lets you audit user access and create, edit or delete OneLake security roles from one place, without opening each item?
A. Role management in the Secure section of the OneLake catalog
B. Recommended actions in the Govern section
C. Protection policies on sensitivity labels
D. Domain assignment by a Fabric admin

**Q15.** How do governance signals affect Copilot and data agents?
A. They ignore sensitivity labels and read every item they can see
B. They use only items marked Certified and skip Promoted items
C. They treat all items alike, so metadata matters only to human consumers
D. They prioritize endorsed items over unendorsed ones, follow the same access boundaries that labels set for people, and use metadata as context

**Q16.** Which pairing of governance signal and what it tells consumers is right?
A. Endorsement shows what is sensitive, classification shows what is trusted, and security controls show where data came from
B. Classification shows what is sensitive, endorsement shows what is trusted, and security controls decide who can open and use the data
C. Classification shows what is trusted, endorsement shows who can open the data, and security controls show what is sensitive
D. Classification and endorsement decide who can open the data, and security controls show what is trusted

## Answer key

**Q1. D.** Sensitivity labels are metadata tags that classify items by sensitivity, are visible for all item types, and can restrict who opens an item through protection policies. A signals trust, not sensitivity. B groups workspaces by business area. C shows how data flows from source to destination.

**Q2. B.** Labels flow with the data automatically through inheritance, so classifying at the source can protect every item built from it. A, C and D contradict that.

**Q3. A.** Labels travel with the data when it is exported through supported paths such as Excel, PDF, PowerPoint and Power BI Desktop files. B and C contradict that. D names only one of the supported paths.

**Q4. C.** Descriptions, workspace naming conventions and tags make sensitivity visible, but none of them enforce access controls. A is wrong because endorsement signals trust and enforces no access. B is wrong because labels need configuration by the security team. D is wrong because the alternatives exist.

**Q5. B.** Even exploratory data benefits from a baseline label, since an unlabeled item gives consumers no information about its sensitivity. A is wrong because labels are not limited to production data. C describes a behaviour the module does not state, since inheritance runs downstream from the data item. D confuses endorsement, which signals trust, with classification.

**Q6. D.** Promoted can be applied by any user with write permissions. Certified and Master data are for authorized reviewers only. A and B give those levels to a writer. C is wrong because Promoted needs only write permission.

**Q7. C.** Master data endorsement applies only to items that contain data, such as lakehouses and semantic models. A is the scope for Promoted and Certified, which cover nearly all items except Power BI dashboards. B and D are not conditions the module states.

**Q8. A.** The absence of endorsement is also a signal: in a well-governed environment, unendorsed items are understood to be personal, experimental or not yet reviewed. B is wrong because unendorsed items are not blocked, they just lack the badge and the search priority. C and D are not meanings the module gives.

**Q9. D.** Fabric admins create domains and assign workspaces to them, with subdomains for finer groupings. A categorize individual items, and admins define them while data owners apply them. B explain what an item contains. C shows how data flows.

**Q10. C.** Lineage shows how data flows from source to destination, so consumers can trace where data comes from. A and B describe or categorize the item. D groups workspaces by business area.

**Q11. A.** The Govern section shows insights on gaps, recommended actions with a filtered list of items to fix, and reports on label coverage, endorsement and freshness. B shows who can access what. C and D do not report governance gaps.

**Q12. B.** Admins see tenant-wide insights that refresh daily from admin monitoring storage, and data owners see insights scoped to their own items, refreshed when they access the section. A, C and D each misstate scope or refresh.

**Q13. C.** Missing sensitivity labels leave sensitive data unprotected. A leaves items invisible to consumers searching the catalog. B looks the same as someone's experiment. D concerns data freshness, not protection.

**Q14. A.** The Secure section gives a centralized view of access, and role management lets you audit access and create, edit or delete security roles in one place. B closes governance gaps. C controls who opens labeled items. D groups workspaces.

**Q15. D.** Copilot and data agents prioritize endorsed items, sensitivity labels set the same access boundaries for AI as for people, and rich metadata gives AI better context. A, B and C each contradict one of those.

**Q16. B.** Classification tells consumers what is sensitive, endorsement tells them what is trusted, and security controls determine who can actually open and use the data. A, C and D swap those roles.
