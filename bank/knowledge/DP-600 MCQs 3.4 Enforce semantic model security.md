# DP-600 — Module 3-4: Enforce semantic model security

- **Learning path:** Design and manage semantic models in Microsoft Fabric (path 3 of the DP-600T00 course)
- **Learn module:** enforce-semantic-model-security. Units used: Implement row-level security, Apply object-level security, Test security and manage roles. The Introduction, Exercise, Module assessment and Summary units are not tested here.
- **Exam link:** Domain 3, Develop and manage semantic models: implement row-level and object-level security, and manage roles (3.4).
- **Format:** 16 questions, 4 options each, one correct. Correct answers: A×4, B×4, C×4, D×4. Spread by unit: row-level security 6, object-level security 5, test and manage roles 5.

Sources:
- Implement row-level security, https://learn.microsoft.com/en-us/training/modules/enforce-semantic-model-security/2-row-level-security
- Apply object-level security, https://learn.microsoft.com/en-us/training/modules/enforce-semantic-model-security/3-object-level-security
- Test security and manage roles, https://learn.microsoft.com/en-us/training/modules/enforce-semantic-model-security/4-test-manage-roles

## Questions

**Q1.** How does row-level security (RLS) restrict data?
A. You define roles containing DAX filter expressions, and a user in a role sees only rows where the expression evaluates to TRUE
B. It encrypts the fact table at rest
C. It hides entire columns from users
D. It applies only to Excel exports

**Q2.** For best performance in a star schema, which tables should RLS filter expressions target?
A. The fact tables directly
B. The dimension tables, letting relationships propagate the filter to the facts
C. Calculated tables only
D. Every table at once

**Q3.** Why is dynamic security with `USERPRINCIPALNAME()` preferred over separate static per-region roles?
A. It encrypts user email addresses
B. It requires republishing the model for each new user
C. Adding or removing users becomes a data change, not a model change, so it scales without new roles
D. It bypasses model relationships

**Q4.** You test RLS in Power BI Desktop and deploy to the service. Which function returns the same `user@domain.com` format in both, making it the reliable choice?
A. `USERNAME()`, because it's always `DOMAIN\username`
B. `LOOKUPVALUE()`
C. `USEROBJECTID()`
D. `USERPRINCIPALNAME()`, which always returns the user principal name format

**Q5.** You want a role whose members see no detail rows in the Sales table. Which filter expression achieves that?
A. `FALSE()` on the Sales table
B. `TRUE()` on the Sales table
C. A role with no rules at all
D. `USERPRINCIPALNAME()` with no column comparison

**Q6.** Your DirectQuery source supports single sign-on (SSO). What does that mean for RLS?
A. You must still define every RLS role in the semantic model
B. The source database can enforce its own row-level security using the passed-through identity, so you don't need RLS roles in the model
C. RLS becomes impossible
D. Only static rules will work

**Q7.** How does object-level security (OLS) differ from RLS?
A. OLS filters rows while RLS hides columns
B. They are identical features
C. OLS controls which tables and columns are visible (hiding the object and its metadata); RLS filters which rows are returned
D. OLS works only in Excel

**Q8.** Where do you configure OLS, given it can't be done natively in Power BI Desktop?
A. In the Power Query editor
B. In the report view
C. In a DAX measure
D. In an external tool like Tabular Editor, by setting a table or column permission to None

**Q9.** A user is a workspace Member and is also in an OLS role that hides the Salary column. Do they see Salary?
A. Yes — Admin, Member, and Contributor roles have edit permission and bypass OLS; only Viewers are subject to it
B. No — OLS always applies to everyone
C. Only when they open the report in the service
D. Only when they open the report in Desktop

**Q10.** Tables A, B, and C are related in a chain (A → B → C). Can you secure table B with OLS?
A. Yes, securing B has no side effects
B. No — securing B would break the filter path between A and C; you can still secure individual columns in B as long as the table itself stays accessible
C. Yes, but only in Desktop
D. No table can ever be secured

**Q11.** Can you hide a measure directly with OLS, and what happens to a measure that references a secured column?
A. Yes, measures are hidden directly, and referencing measures are unaffected
B. No, and referencing measures stay fully visible with their values
C. No — measures can't be hidden directly, but any measure that references a secured table or column is automatically restricted for users without access
D. Measures are always exposed to everyone regardless of OLS

**Q12.** What's the fastest way to preview a report as a specific role (entering a test email for dynamic rules) before publishing?
A. Publish first and ask a user to check
B. Delete the role and re-add it
C. Export the report to Excel
D. Use "View as" on the Modeling tab, select the role, and enter a test address in the Other user field

**Q13.** You want to assign role membership to a group. Which group type is NOT supported, forcing you to use Microsoft Entra security groups instead?
A. Microsoft 365 groups
B. Microsoft Entra security groups
C. Distribution groups
D. Service principals

**Q14.** A user is assigned to two RLS roles — one filtering to "West" and one to "East". What data do they see?
A. Only West (the first role listed)
B. The union of both — RLS across multiple roles is additive, so they see West and East rows
C. No rows, because the roles conflict
D. Only rows common to both roles

**Q15.** A user has Viewer access to a workspace but isn't assigned to any RLS role. What do they see?
A. No data at all
B. Only aggregated data
C. All data — a Viewer not assigned to any role sees everything, so you must always assign Viewers to a role
D. An access error

**Q16.** What's the recommended approach for scalable role-membership management?
A. Add each user individually to every role
B. Use Microsoft 365 groups
C. Avoid groups entirely
D. Map roles to Microsoft Entra security groups, so membership changes update data access automatically without touching Power BI

## Answer key

**Q1. A.** RLS uses roles with DAX filter expressions; a user in a role sees only rows where the expression is TRUE. B, C and D misdescribe it (C is OLS behavior).

**Q2. B.** Filter dimension tables and let relationships propagate to the (larger) fact tables — more efficient than filtering facts directly. A, C and D are slower or wrong.

**Q3. C.** With dynamic security, adding/removing users is a data change, not a model change, so it scales without new roles or republishing. A, B and D are false.

**Q4. D.** `USERPRINCIPALNAME()` always returns `user@domain.com` in both Desktop and the service, so it's the consistent choice; `USERNAME()` differs by environment. A, B and C are wrong.

**Q5. A.** `FALSE()` on the Sales table blocks all its rows. A no-rules role (C) exposes all rows, `TRUE()` (B) shows everything, and D isn't a valid detail-blocking filter.

**Q6. B.** With DirectQuery SSO, the source enforces its own RLS using the passed-through identity, so you don't define RLS roles in the model. A, C and D are wrong.

**Q7. C.** OLS controls which tables/columns are visible (hiding the object and its metadata); RLS filters rows. A reverses them, B and D are false.

**Q8. D.** OLS isn't configurable natively in Desktop; use an external tool like Tabular Editor and set the object's permission to None. A, B and C can't set OLS.

**Q9. A.** Admin, Member, and Contributor workspace roles have edit permission and bypass OLS; only Viewers are subject to it, so the Member sees Salary. B, C and D are wrong.

**Q10. B.** Securing the middle table B would break the A→C filter path, so you can't; you can still secure individual columns in B while the table stays accessible. A, C and D are wrong.

**Q11. C.** Measures can't be hidden directly, but a measure referencing a secured table/column is automatically restricted for users without access. A, B and D are false.

**Q12. D.** "View as" on the Modeling tab previews a role, and for dynamic rules you enter a test address in the Other user field. A, B and C don't preview a role quickly.

**Q13. A.** Microsoft 365 groups aren't supported for role membership; use Microsoft Entra security groups. Entra security groups, distribution groups, and service principals (B, C, D) are all supported.

**Q14. B.** Multiple RLS roles are additive: the user sees the union of all permitted rows (West and East). A, C and D misstate the combination.

**Q15. C.** A Viewer not assigned to any RLS role sees all data, so you must always assign Viewers to a role. A, B and D are wrong.

**Q16. D.** Map roles to Microsoft Entra security groups so membership changes propagate automatically without editing Power BI. A doesn't scale, B is unsupported, and C forgoes the benefit.
