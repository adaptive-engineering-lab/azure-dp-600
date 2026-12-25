# DP-600 — Module 3-1: Create DAX calculations in semantic models

- **Learning path:** Design and manage semantic models in Microsoft Fabric (path 3 of the DP-600T00 course)
- **Learn module:** dax-power-bi-create-calculations. Units used: Create calculated tables, Create calculated columns, Understand implicit measures, Create explicit measures, Use iterator functions. The Introduction, Exercise, Check-your-knowledge and Summary units are not tested here.
- **Exam link:** Domain 3, Develop and manage semantic models: create calculated tables, calculated columns, and measures with DAX (3.2).
- **Format:** 20 questions, 4 options each, one correct. Correct answers: A×5, B×5, C×5, D×5. Spread by unit: calculated tables 4, calculated columns 4, implicit measures 4, explicit measures 4, iterator functions 4.

Sources:
- Create calculated tables, https://learn.microsoft.com/en-us/training/modules/dax-power-bi-create-calculations/2-calculated-tables
- Create calculated columns, https://learn.microsoft.com/en-us/training/modules/dax-power-bi-create-calculations/3-calculated-columns
- Understand implicit measures, https://learn.microsoft.com/en-us/training/modules/dax-power-bi-create-calculations/4-implicit-measures
- Create explicit measures, https://learn.microsoft.com/en-us/training/modules/dax-power-bi-create-calculations/5-explicit-measures
- Use iterator functions, https://learn.microsoft.com/en-us/training/modules/dax-power-bi-create-calculations/6-iterator-functions

## Questions

**Q1.** Why would you create a calculated table such as `Ship Date = 'Date'`?
A. To get a second date table so you can build an active relationship on ship date, since only one relationship between Sales and Date can be active at a time
B. To reduce the model's size
C. To delete the original Date table
D. To avoid using measures

**Q2.** What does the `6` do in `CALENDARAUTO(6)`?
A. Generates six years of dates
B. Sets June as the last month of the fiscal year
C. Starts the calendar in June only
D. Creates six columns

**Q3.** To mark a column as the model's date table, Power BI validates that it has what?
A. At least one null value
B. Duplicate values for grouping
C. Unique, non-null, contiguous date values (with a consistent timestamp for Date/Time types)
D. Fewer than 365 rows

**Q4.** You only need to filter Sales by one alternate date role. What's the lighter-weight alternative to duplicating the Date table?
A. Create two more calculated tables
B. Delete the active relationship
C. Use the built-in auto date/time feature
D. Use a measure that activates the inactive relationship (e.g., `USERELATIONSHIP`), avoiding the extra table and its model-size cost

**Q5.** You need a new column. Which approach is generally preferred, and why?
A. A custom column in Power Query, because it loads into the model more compactly than a DAX calculated column
B. A calculated column always, because it's faster
C. A measure, because columns can't be added after load
D. Neither — add it in the report visual

**Q6.** When is a DAX calculated column the recommended choice?
A. For every new column
B. When adding columns to a calculated table, or when the formula depends on summarized data or needs DAX-only functions like `RELATED`/`RELATEDTABLE`
C. Only for text columns
D. When you want to avoid storage entirely

**Q7.** A calculated column on `Sales` needs `List Price` from the related `Product` table. Which function, and why?
A. `LOOKUPVALUE`, because `RELATED` doesn't work with relationships
B. `RELATEDTABLE`, because it returns a scalar value
C. `RELATED`, because it fetches the one-side value and is usually faster than `LOOKUPVALUE`
D. `SUMX`, because it iterates rows

**Q8.** What does "row context" mean when a calculated-column formula is evaluated?
A. The filter context coming from the report visual
B. All rows aggregated together
C. The relationship between two tables
D. The current row — the formula is evaluated once per row, using that row's values

**Q9.** What is an implicit measure?
A. An automatic summarization of a column in a visual, controlled by the column's Summarization property
B. A DAX formula you write and store in the model
C. A calculated column
D. A relationship between two tables

**Q10.** Why does Power BI default `Unit Price` to Average rather than Sum?
A. Because averages are always more correct
B. Because unit prices are rates (non-additive), so summing them produces misleading results
C. Because Unit Price is a text column
D. Because the column contains nulls

**Q11.** Which statement about summarization is correct?
A. Only numeric columns can ever be summarized in a visual
B. The sigma (∑) symbol appears next to every column
C. Non-numeric columns can still be aggregated (e.g., Count Distinct on text, Earliest/Latest on dates) even though the sigma shows only on numeric fields
D. Date columns can't be counted at all

**Q12.** What's the biggest limitation of implicit measures?
A. Report authors can never change them
B. They only work on date columns
C. They store a value for every row
D. They handle only simple single-aggregation scenarios; a ratio like month-over-year sales needs an explicit measure

**Q13.** Which statement about an explicit measure is correct?
A. It isn't stored in the model; Power BI evaluates it at query time using filter context, and it must use a function to summarize
B. It stores a value for every row at refresh time
C. It can reference a column directly without any function
D. It is evaluated using row context like a calculated column

**Q14.** An order can have multiple order lines, so the `Sales Order` column has duplicates. Which function gives the correct order count?
A. `COUNT`
B. `DISTINCTCOUNT`
C. `COUNTROWS(Sales)`
D. `SUM`

**Q15.** Redefining `Profit = [Revenue] - [Cost]` (a compound measure) instead of using a `Profit Amount` calculated column does what?
A. Increases the model's size
B. Breaks the Revenue measure
C. Reduces model size and shortens refresh time, because the calculated column is no longer needed
D. Has no effect either way

**Q16.** How do calculated columns and measures differ in evaluation?
A. Both use filter context at query time
B. Both use row context at refresh time
C. Columns use filter context; measures use row context
D. A calculated column is evaluated in row context at refresh time; a measure is evaluated in filter context at query time

**Q17.** Which statement about iterator (X) functions is correct?
A. They evaluate an expression for each row of a table using row context, and `SUM` is internally converted to `SUMX` with the same result and performance
B. They never use row context
C. They can only aggregate a single column
D. They store their results in the model

**Q18.** You need revenue = quantity × unit price × (1 − discount), summed across rows. Which approach works?
A. `SUM(Sales[Sales Amount])` only
B. `SUMX(Sales, Sales[Order Quantity] * Sales[Unit Price] * (1 - Sales[Unit Price Discount Pct]))`, because `SUM` can't multiply columns row by row
C. A calculated column plus `SUM`, which is always better
D. `COUNTROWS(Sales)`

**Q19.** You want average revenue per sales order, but each row is one order line. How do you compute it?
A. `AVERAGEX(Sales, [Revenue])`, iterating line items
B. `AVERAGE(Sales[Revenue])`
C. `AVERAGEX(VALUES('Sales Order'[Sales Order]), [Revenue])` — iterate the unique orders, not the line items
D. `SUMX(Sales, [Revenue])`

**Q20.** By default `RANKX` skips ranks for ties and also ranks the total row. How do you get sequential ranks with no gaps and blank the total?
A. Use `COUNT` instead of `RANKX`
B. Remove the `ALL` function
C. Switch to ascending order
D. Pass the `DENSE` argument for no gaps, and wrap it in `IF(HASONEVALUE(...))` to return BLANK for the total

## Answer key

**Q1. A.** Duplicating the Date table gives a second date table you can relate to Sales on ship date, since only one Sales-to-Date relationship can be active at a time. B is false (it adds size), and C and D are wrong.

**Q2. B.** The optional argument to `CALENDARAUTO` sets the last month of the fiscal year, so `6` means a June year-end. A, C and D misread the argument.

**Q3. C.** Marking a date table requires unique, non-null, contiguous dates (and a consistent timestamp for Date/Time). A, B and D would fail validation.

**Q4. D.** When only one alternate date role is needed, a measure using `USERELATIONSHIP` activates the inactive relationship without the model-size cost of a duplicate table. A, B and C don't meet the need efficiently.

**Q5. A.** A Power Query custom column loads into the model more compactly than a DAX calculated column, so it's generally preferred. B, C and D are wrong.

**Q6. B.** Calculated columns are recommended for calculated tables, formulas that depend on summarized data, or DAX-only functions like `RELATED`/`RELATEDTABLE`. A over-uses them, and C and D are false.

**Q7. C.** `RELATED` fetches the value from the one-side of a relationship and is usually faster than `LOOKUPVALUE`. A and B misstate the functions, and D doesn't fetch a related scalar.

**Q8. D.** Row context means the current row: a calculated column's formula is evaluated once per row using that row's values. A, B and C describe other concepts.

**Q9. A.** An implicit measure is the automatic summarization of a column in a visual, governed by its Summarization property. B describes an explicit measure, and C and D are different objects.

**Q10. B.** Unit prices are rates (non-additive), so Power BI defaults them to Average because summing them misleads. A, C and D are false.

**Q11. C.** Non-numeric columns can still be aggregated (Count Distinct on text, Earliest/Latest on dates) even though the sigma appears only on numeric fields. A, B and D are wrong.

**Q12. D.** Implicit measures handle only simple single-aggregation scenarios; a ratio such as month-over-year sales requires an explicit measure. A, B and C are false.

**Q13. A.** An explicit measure isn't stored; Power BI evaluates it at query time in filter context, and it must use a function to summarize. B, C and D describe calculated-column behavior or are wrong.

**Q14. B.** `DISTINCTCOUNT` counts unique values, giving the correct order count when `Sales Order` has duplicate rows per order. `COUNT` and `COUNTROWS` count lines, and `SUM` adds values.

**Q15. C.** Replacing the calculated column with a compound measure reduces model size and refresh time, since the column is no longer stored. A, B and D are wrong.

**Q16. D.** A calculated column is evaluated in row context at refresh time; a measure is evaluated in filter context at query time. A, B and C mix these up.

**Q17. A.** Iterator functions evaluate an expression per row using row context, and `SUM` is internally `SUMX` with identical result and performance. B, C and D are false.

**Q18. B.** `SUMX` iterates each row and can multiply columns before summing, which plain `SUM` can't do. A sums a single column, and C and D don't produce the row-level product.

**Q19. C.** `AVERAGEX(VALUES('Sales Order'[Sales Order]), [Revenue])` iterates unique orders, giving per-order average; iterating `Sales` (A) averages line items instead. B and D don't compute per-order average.

**Q20. D.** The `DENSE` argument removes rank gaps, and wrapping in `IF(HASONEVALUE(...))` returns BLANK for the total row. A, B and C don't achieve both.
