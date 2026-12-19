# DP-600 — Module 5-2: Secure a Microsoft Fabric data warehouse

- **Learning path:** Secure and govern analytics data in Microsoft Fabric (path 5 of the DP-600T00 course)
- **Learn module:** secure-data-warehouse-in-microsoft-fabric. Units used: Introduction, Explore dynamic data masking, Implement row-level security, Implement column-level security, Configure SQL granular permissions using T-SQL, Summary. The exercise unit is hands-on only and the module assessment was not opened, so neither is tested here.
- **Exam link:** Domain 1, Implement security and governance: row-level, column-level, object-level and file-level access control (1.3).
- **Format:** 20 questions, 4 options each, one correct. Correct answers: A×5, B×5, C×5, D×5. Spread by unit: Introduction 2, dynamic data masking 6, row-level security 5, column-level security 3, SQL granular permissions 4.

Sources:
- Introduction, https://learn.microsoft.com/en-us/training/modules/secure-data-warehouse-in-microsoft-fabric/1-introduction
- Explore dynamic data masking, https://learn.microsoft.com/en-us/training/modules/secure-data-warehouse-in-microsoft-fabric/2-explore-dynamic-data-masking
- Implement row-level security, https://learn.microsoft.com/en-us/training/modules/secure-data-warehouse-in-microsoft-fabric/3-implement-row-level-security
- Implement column-level security, https://learn.microsoft.com/en-us/training/modules/secure-data-warehouse-in-microsoft-fabric/4-implement-column-level-security
- Configure SQL granular permissions using T-SQL, https://learn.microsoft.com/en-us/training/modules/secure-data-warehouse-in-microsoft-fabric/5-configure-sql-granular-permissions
- Summary, https://learn.microsoft.com/en-us/training/modules/secure-data-warehouse-in-microsoft-fabric/8-summary

## Questions

**Q1.** Which warehouse security layer records logins, queries and permission changes, so you can report on compliance and spot unauthorized access?
A. Item permissions
B. SQL audit logs
C. Dynamic data masking
D. Workspace roles

**Q2.** Warehouse data is encrypted at rest by default with Microsoft-managed keys. A team needs to control the encryption keys itself. What does the module point to?
A. A security policy with STATE = ON
B. The UNMASK permission on the warehouse
C. Item permissions on the warehouse
D. Customer-managed keys through Azure Key Vault

**Q3.** A date column has a default() mask. What does a user without unmask rights see in the results?
A. 1900-01-01
B. XXXX
C. 0
D. The original date with the year hidden

**Q4.** The Email column holds johndoe@contoso.com and has an email() mask. What does a nonprivileged user see?
A. XXXX@XXXX.com
B. johndoe@XXXX.com
C. jXXX@XXXX.com
D. j*****@contoso.com

**Q5.** You want a nonprivileged user to see only the last four digits of a card number, as XXXX-XXXX-XXXX-3456. Which masking rule do you apply?
A. partial(0,"XXXX-XXXX-XXXX-",4)
B. email()
C. default()
D. random(0, 9999)

**Q6.** A marketing analyst has no CONTROL permission and must see the real values in dbo.Customers, with no extra rights. Which statement do you run?
A. GRANT ALTER ANY MASK TO [analyst@contoso.com]
B. Add the analyst to the Contributor workspace role
C. GRANT UNMASK ON dbo.Customers TO [analyst@contoso.com]
D. ALTER COLUMN ... DROP MASKED on every masked column

**Q7.** A data engineer must add and remove masks on columns without being an admin. Which permission do you grant?
A. UNMASK on the table
B. CONTROL on the warehouse
C. EXECUTE on the schema
D. ALTER ANY MASK

**Q8.** A user with only query permission divides by a masked salary column and gets a divide-by-zero error only when the hidden value matches their guess. What does this show?
A. The mask rule was dropped
B. The data is not physically obscured, so users can infer real values
C. UNMASK is granted to everyone by default
D. Masks only protect string columns

**Q9.** Which two components does row-level security use together?
A. A masking rule and an UNMASK grant
B. A DENY statement and a database role
C. A filter predicate and a security policy
D. A sensitivity label and an item permission

**Q10.** For which operations does an RLS filter predicate hide rows from a user?
A. SELECT only
B. SELECT, UPDATE, DELETE and INSERT
C. INSERT and UPDATE only
D. SELECT, UPDATE and DELETE, but not INSERT

**Q11.** A Sales table has an RLS predicate that returns true only when SalesPerson equals USER_NAME(), with no clause for admins. A workspace Admin queries the table. What do they see?
A. Only rows whose SalesPerson matches their own name, which can be none, because RLS applies to Admins, Members and Contributors too
B. All rows, because workspace Admins are exempt from security policies
C. All rows, because holding CONTROL overrides a filter predicate
D. A permission error, because secured tables reject Admin queries

**Q12.** How do you switch off an RLS security policy temporarily, without dropping it?
A. Drop the filter predicate function
B. Set STATE = OFF on the security policy
C. REVOKE UNMASK from the affected users
D. Add DENY SELECT for each affected user

**Q13.** RLS is open to side-channel attacks, where a crafted query reveals filtered values. What does the module recommend to reduce the risk?
A. Add a second filter predicate to the same table, so each row is checked twice
B. Remove the filter predicate and rely on workspace roles alone
C. Give every user the UNMASK permission, so masked values are no longer sensitive
D. Combine RLS with column-level security and dynamic data masking, and restrict ALTER ANY SECURITY POLICY to trusted users

**Q14.** The Receptionist role must read the Patients table but never the MedicalHistory column. Which approach does the module use?
A. GRANT SELECT on dbo.Patients to the role, then DENY SELECT on the MedicalHistory column
B. DENY SELECT on dbo.Patients to the role, then GRANT SELECT on the MedicalHistory column
C. Add a default() mask to the MedicalHistory column
D. Create a security policy with a filter predicate on MedicalHistory

**Q15.** A user in the Receptionist role has SELECT on dbo.Patients and a column-level DENY on MedicalHistory. They run a query that selects MedicalHistory. What happens?
A. The column returns XXXX in every row
B. The column returns NULL in every row
C. They get a permission error for that column, while the rest of the table stays readable
D. The query succeeds, with the column silently left out

**Q16.** Power BI reads a warehouse table in Direct Lake mode, and column-level security is applied to that table. What happens?
A. Queries are blocked until the column-level security is removed
B. Queries automatically fall back to DirectQuery mode, and security is still enforced
C. Direct Lake keeps working and ignores the column restriction
D. The semantic model switches to Import mode

**Q17.** A role must read dbo.Sales and correct existing rows, but never add or remove rows. Which permissions fit?
A. SELECT and UPDATE
B. SELECT and INSERT
C. SELECT and DELETE
D. SELECT, INSERT, UPDATE and DELETE

**Q18.** A developer must be able to change the definition of the stored procedure dbo.usp_GetSalesData. Which is the narrowest permission on the procedure from the module's list?
A. EXECUTE
B. SELECT
C. ALTER
D. CONTROL

**Q19.** A user is granted SELECT on dbo.Payroll through one role and denied SELECT on dbo.Payroll through another. What is the result?
A. GRANT wins, because it was applied first
B. The most recent statement wins
C. The two cancel out and the user gets default access
D. DENY wins, and the user cannot read the table

**Q20.** An application reads data only through the stored procedure dbo.usp_GetSalesData. Following least privilege, what does it get?
A. SELECT on the underlying Sales tables
B. EXECUTE on the procedure, with no direct SELECT on the tables
C. CONTROL on the procedure
D. ALTER on the procedure and SELECT on the views

## Answer key

**Q1. B.** SQL audit logs capture user activity such as logins, queries and permission changes, with audit data available through Microsoft Purview and PowerShell. A shares a warehouse without broad workspace access. C hides column values at query time. D controls who can access and manage items.

**Q2. D.** Data is encrypted at rest with Microsoft-managed keys by default, and customer-managed keys through Azure Key Vault give you control. A filters rows. B governs who sees unmasked values. C shares an item for downstream use.

**Q3. A.** default() replaces a value based on its data type: numbers become 0, strings become XXXX and dates become 1900-01-01. B is the string result. C is the number result. D is wrong because default() replaces the whole value, not part of it.

**Q4. C.** email() shows the first character followed by XXX@XXXX.com, whatever the original domain. A hides the first character too. B and D keep part of the real address, which email() does not.

**Q5. A.** partial(prefix, padding, suffix) exposes a set number of characters at the start and end, with custom padding between. B is for email addresses. C replaces the whole value. D replaces numeric or binary values with a random number in a range.

**Q6. C.** UNMASK gives a non-admin user real values without admin or ownership rights. A lets them add or remove masks, not read unmasked values. B is broader than needed, since Contributors hold CONTROL. D removes the mask for everyone.

**Q7. D.** Adding or removing masks needs ALTER ANY MASK. A lets a user see real values but not manage masks. B is the ownership-level permission that Admins, Members and Contributors hold, more than needed. C is for running functions and procedures.

**Q8. B.** The note on masking says the data is not physically obscured, so a crafted query can leak it. Masking is one layer, not the only control. A is wrong because the mask stays in place. C is wrong because only users with CONTROL see unmasked values by default. D is wrong because default() and random() mask numbers too.

**Q9. C.** RLS uses a filter predicate, an inline table-valued function that returns true or false per row, and a security policy that binds it to a table. A is masking. B is column and object security. D is classification and sharing.

**Q10. D.** Rows where the predicate returns false are invisible for SELECT, UPDATE and DELETE, and INSERT is not affected. A leaves out UPDATE and DELETE. B wrongly includes INSERT. C is wrong on both counts.

**Q11. A.** RLS applies to all users, including workspace Admins, Members and Contributors, unless the predicate explicitly includes them. B and C contradict that. D is an invented behaviour.

**Q12. B.** Setting STATE = OFF disables the policy for the time being. A removes the predicate instead of pausing the policy. C is a masking permission. D blocks access rather than lifting a filter.

**Q13. D.** The module advises combining RLS with column-level security and dynamic data masking, and limiting ALTER ANY SECURITY POLICY to trusted users. A does not stop crafted queries. B removes the row filtering. C weakens masking.

**Q14. A.** Grant SELECT on the table, then DENY SELECT on the sensitive column for the roles that must not see it. B fails because DENY wins over GRANT, so the whole table stays denied. C masks values, but the column stays queryable. D filters rows, not columns.

**Q15. C.** Users without permission to a column get an error when they select it, and the rest of the table stays accessible. A is what a mask would show. B and D are behaviours the module does not describe.

**Q16. B.** When Power BI reads a warehouse table in Direct Lake mode and column-level security applies, queries fall back to DirectQuery, with security still enforced. A, C and D are not what the module states.

**Q17. A.** SELECT reads data and UPDATE modifies existing rows. B adds rows. C removes rows. D grants all four.

**Q18. C.** ALTER modifies the definition of a function or stored procedure. A only runs it. B applies to tables and views. D gives full ownership-level rights over the object, which is broader than needed.

**Q19. D.** When a user has both a GRANT and a DENY on the same permission, DENY always wins. A, B and C describe rules the module does not use.

**Q20. B.** An application that reads through stored procedures gets EXECUTE on those procedures, not SELECT on the underlying tables. A is the broad table access the module warns against. C and D give more than the application needs.
