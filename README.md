# What does it do?
Processes a list of financial transactions (Objects) and generates a formatted summary report.

It calculates the followings

* The Total Balance (sum of all numbers).
* The Total Income (sum of only positive numbers).
* The Total Expenses (sum of only negative numbers).
* A "Flagged" List: A list of any transaction larger than FLAGGED_AMOUNT (positive or negative) to be reviewed for fraud.

## Constraints:
* Use Array Methods: Instead of a standard for loop, try to use .filter() to separate income/expenses and .reduce() to calculate the totals.
* Output to File: Save the final report as a .txt file (e.g., report.txt).
* Formatting: Use a function to format the numbers as currency (e.g., -1200 becomes -$1,200.00).