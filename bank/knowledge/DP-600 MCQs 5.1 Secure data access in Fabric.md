# DP-600 — Module 5-1: Secure data access in Microsoft Fabric

- **Learning path:** Secure and govern analytics data in Microsoft Fabric (path 5 of the DP-600T00 course)
- **Learn module:** secure-data-access-in-fabric. Units used: Introduction, Understand the Fabric security model, Configure workspace and item permissions, Apply granular permissions, Summary. The exercise unit is hands-on only and is not tested.
- **Exam link:** Domain 1, subskills 1.1 (workspace roles), 1.2 (item permissions), 1.3 (row, column, object and file-level access, including OneLake security).
- **Format:** 16 questions, 4 options each, one correct. Correct answers: A×4, B×4, C×4, D×4. The module has three short teaching units, so 16 covers it without padding.

Sources:
- Understand the Fabric security model, https://learn.microsoft.com/en-us/training/modules/secure-data-access-in-fabric/2-understand-fabric-security-model
- Configure workspace and item permissions, https://learn.microsoft.com/en-us/training/modules/secure-data-access-in-fabric/3-configure-workspace-and-item-permissions
- Apply granular permissions, https://learn.microsoft.com/en-us/training/modules/secure-data-access-in-fabric/4-apply-granular-permissions
- Summary, https://learn.microsoft.com/en-us/training/modules/secure-data-access-in-fabric/7-summary

## Questions

**Q1.** Fabric evaluates a user's access in three levels, one after another. Which level is checked last?
A. Microsoft Entra ID authentication
B. Fabric access
C. Data security: whether the user can perform the action on a table or file
D. Capacity assignment

**Q2.** At a healthcare company, a new data engineer must create Fabric items in an existing workspace and read all data in an existing lakehouse there. They must not manage sharing or permissions. Following least privilege, which workspace role fits?
A. Contributor
B. Viewer
C. Member
D. Admin

**Q3.** Months later the same engineer only needs to read one lakehouse and no longer creates items. What is the least-privilege change?
A. Keep the Contributor role and add a OneLake security role to restrict them
B. Change the role to Viewer
C. Change the role to Member
D. Remove the workspace role and share that one lakehouse with item permissions

**Q4.** A user in the Viewer workspace role opens a notebook and tries to read tables from a lakehouse in that workspace. They get no data. Why?
A. Viewers cannot see items listed in the workspace
B. Viewers have no access to the underlying OneLake data by default
C. Notebooks can only be opened by Contributors
D. Spark is blocked for the Viewer role

**Q5.** A lakehouse is shared with a user and no extra permission is ticked beyond the default. What can the user do?
A. Query all tables with T-SQL
B. See the item's metadata and view associated reports, but read no underlying data
C. Read all tables through Apache Spark
D. Browse all tables in Lakehouse explorer

**Q6.** When you share a lakehouse, which extra permission also adds the recipient to the DefaultReader OneLake security role?
A. Read
B. Read all SQL endpoint data
C. Build reports on the default semantic model
D. Read all Apache Spark and subscribe to events

**Q7.** Following the module's decision rule, how do you restrict what a user can reach through the SQL analytics endpoint of a lakehouse?
A. T-SQL permissions: GRANT, DENY and REVOKE
B. A OneLake security role
C. The workspace Viewer role
D. A sensitivity label on the lakehouse

**Q8.** Which control limits Spark and OneLake API access to specific tables or folders inside a lakehouse?
A. GRANT on the SQL analytics endpoint
B. The item's Read permission
C. OneLake security roles
D. The Contributor workspace role

**Q9.** Which workspace roles can create or modify OneLake security roles?
A. Admin only
B. Admin, Member and Contributor
C. Any role that has the Share permission
D. Admin and Member

**Q10.** You create a OneLake security role with a row filter and add a workspace Contributor to it. They still see every row in a notebook. Why?
A. Row filters need a nightly refresh before they apply
B. Admin, Member and Contributor already have full read and write access, and OneLake security roles do not restrict them
C. Row filters apply only to the SQL analytics endpoint
D. The Contributor must first be removed from the Viewer role

**Q11.** A scientist has the Viewer role and was shared the lakehouse with "Read all Apache Spark and subscribe to events". You put them in a custom OneLake role that grants one table, but they still read every table. What do you do?
A. Promote them to Contributor
B. Add a deny rule to the custom role
C. Also remove them from the DefaultReader role
D. Delete the custom role

**Q12.** Which of these is a component of a OneLake security role?
A. Constraints: optional row or column filters
B. Capacity SKU
C. Sensitivity label
D. Refresh schedule

**Q13.** A partner user in the Viewer role must edit data in one folder only, without becoming a Contributor. What do you configure?
A. A OneLake security role with ReadWrite on that folder
B. The Contributor workspace role
C. Sharing the lakehouse with "Read all Apache Spark and subscribe to events"
D. The Member workspace role

**Q14.** Which principals can be assigned a workspace role?
A. Individual users only
B. Security groups only
C. Individuals, security groups, Microsoft 365 groups and distribution lists
D. Individuals and security groups only

**Q15.** A user needs access to a lakehouse but should see only certain tables, and the limit must hold across Spark, SQL and OneLake APIs. Which layer do you use?
A. Workspace roles
B. OneLake security
C. Item permissions
D. Compute permissions

**Q16.** Which layer holds permissions such as Read, ReadAll or Write that apply within one specific engine, for example the SQL analytics endpoint?
A. Workspace roles
B. Item permissions
C. OneLake security
D. Compute permissions

## Answer key

**Q1. C.** The order is Entra authentication, then Fabric access, then data security. A is first and B is second. D is not one of the three levels.

**Q2. A.** Contributor can create, view and modify all content and data, without sharing or permission management. B cannot modify items and has no OneLake data by default. C adds sharing. D adds permission management.

**Q3. D.** A workspace role applies to every item, so drop it and share only the lakehouse. A fails because OneLake security roles do not restrict Admin, Member or Contributor. B leaves the engineer seeing every item in the workspace, with no OneLake data by default. C widens access.

**Q4. B.** Viewers see items listed but get no OneLake data unless a OneLake security role or an item data permission grants it. A is wrong because Viewers do see the items. C and D are rules the module does not state.

**Q5. B.** Read is always granted on sharing and covers metadata and associated reports only. A needs "Read all SQL endpoint data". C needs "Read all Apache Spark and subscribe to events". D needs a workspace role that reads all data, such as Contributor.

**Q6. D.** The Spark and OneLake API permission adds the recipient to DefaultReader, which gives read access to all data. A is the always-on metadata permission. B is for T-SQL on the SQL analytics endpoint. C is for building Power BI reports.

**Q7. A.** The module says to use T-SQL permissions to restrict SQL endpoint access. B is the module's tool for Spark and OneLake API access. C does not narrow access. D classifies data and does not grant or restrict it.

**Q8. C.** OneLake security roles grant specific tables or folders and are enforced across engines. A covers the SQL endpoint. B gives metadata only. D gives full access.

**Q9. D.** Only Admin and Member can create or modify OneLake security roles. A is too narrow. B wrongly includes Contributor. C confuses sharing with managing roles.

**Q10. B.** Admin, Member and Contributor already have full read and write access, and the roles do not restrict them. The roles are for Viewers and users with only Read item permission. A is invented. C is wrong because the roles are enforced across Spark, SQL and OneLake APIs. D is wrong because a Contributor is not also a Viewer.

**Q11. C.** DefaultReader gives read access to all data, so remove the user from it when you restrict them to a custom role. A gives more access. B is wrong because OneLake roles define what is granted and have no deny rule. D removes the restriction you want.

**Q12. A.** A role has four components: Data, Permission (Read or ReadWrite), Members and optional Constraints. B, C and D are not parts of a role.

**Q13. A.** ReadWrite lets users edit specific tables or folders without a workspace write role. B and D give write access across the whole workspace. C gives read access to all lakehouse data through Spark, not write access to one folder.

**Q14. C.** All four principal types are allowed. A, B and D each leave some out.

**Q15. B.** OneLake security adds control inside an item and is enforced across all compute engines. A and C show all the data in the item once granted. D applies inside one engine only.

**Q16. D.** Compute permissions control what a user can do through a particular engine. A applies to all items in the workspace. B applies to one shared item. C controls data inside an item, across engines.
