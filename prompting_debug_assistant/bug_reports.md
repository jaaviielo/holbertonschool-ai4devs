Structured Bug Reports
Bug Report 1 – bug1.py

File Name: bug1.py
Fixed File: bug1_fixed.py
Bug Type: Syntax Error

Bug Summary

The program was designed to calculate the average of a list of numbers. However, it could not execute because the if statement was missing a colon.

Root Cause

The conditional statement if len(numbers) == 0 did not include the required colon (:). Python requires a colon after conditional statements to define the beginning of a code block.

Resolution

AI-Generated Suggestion:

AI identified the missing colon and suggested adding it at the end of the if condition.

Before:

python
if len(numbers) == 0


After:

python
if len(numbers) == 0:


Manual Edits:

Added Python assertions to validate the average calculation and the empty-list case.

python
assert result == 20.0
assert calculate_average([]) == 0

Lessons Learned

Python syntax requires correct indentation and colons when defining conditional blocks. Small syntax mistakes can prevent an entire program from running. Testing empty lists also helps verify edge cases.

Bug Report 2 – bug2.js

File Name: bug2.js
Fixed File: bug2_fixed.js
Bug Type: Logical Error

Bug Summary

The program was designed to calculate the total purchase price by adding the product price and tax. However, it subtracted the tax instead, producing an incorrect result.

Root Cause

The function used the subtraction operator (-) instead of the addition operator (+).

Resolution

AI-Generated Suggestion:

AI identified the incorrect mathematical operator and suggested replacing subtraction with addition.

Before:

javascript
let total = price - tax;


After:

javascript
let total = price + tax;


Manual Edits:

Added a return statement in the display function and a console.assert() statement to verify the calculation.

javascript
console.assert(result === 115, "Expected total: 115");

Lessons Learned

A program can execute without producing a runtime error and still return an incorrect result. Logical errors require checking whether the output matches the intended behavior. Assertions help detect incorrect calculations.

Bug Report 3 – bug3.py

File Name: bug3.py
Fixed File: bug3_fixed.py
Bug Type: Runtime Error

Bug Summary

The program was designed to divide two numbers. However, it attempted to divide by zero, causing a ZeroDivisionError during execution.

Root Cause

The function did not validate the divisor before performing the division. Python does not allow division by zero.

Resolution

AI-Generated Suggestion:

AI identified the division-by-zero problem and suggested checking whether the divisor equals zero before performing the calculation.

Before:

python
result = a / b


After:

python
if b == 0:
    raise ValueError("The divisor cannot be zero")

result = a / b


Manual Edits:

Added a successful division test using Python assertions and a try/except block to verify that division by zero is handled correctly.

python
assert result == 4.0

try:
    divide_numbers(20, 0)
except ValueError:
    print("Zero division handled correctly")

Lessons Learned

Input validation is important to prevent runtime exceptions. Exception handling allows developers to manage invalid inputs and provide clearer error messages instead of allowing unexpected program termination.

Bug Report 4 – bug4.c

File Name: bug4.c
Fixed File: bug4_fixed.c
Bug Type: Off-by-one Error

Bug Summary

The program was designed to iterate through an array and print all five elements. However, the loop attempted to access an invalid array index.

Root Cause

The loop used i <= length instead of i < length. Since array indexes start at zero, an array containing five elements has valid indexes from 0 to 4.

Resolution

AI-Generated Suggestion:

AI identified the incorrect loop boundary and suggested changing the comparison operator.

Before:

c
for (int i = 0; i <= length; i++)


After:

c
for (int i = 0; i < length; i++)


Manual Edits:

Added the required C headers and assertions to validate the first and last array elements.

c
#include <stdio.h>
#include <assert.h>

assert(numbers[0] == 10);
assert(numbers[4] == 50);

Lessons Learned

Array indexes in C start at zero. Developers must carefully check loop boundaries to avoid accessing memory outside an array. Testing the first and last elements helps identify off-by-one errors.

Bug Report 5 – bug5.js

File Name: bug5.js
Fixed File: bug5_fixed.js
Bug Type: Data Type Error

Bug Summary

The program was designed to calculate the final price of a product by adding the product price and tax. However, the tax value was stored as a string, causing JavaScript to perform string concatenation instead of numerical addition.

Root Cause

The tax variable contained "15" as a string instead of 15 as a number. JavaScript handles the + operator differently when strings are involved.

Resolution

AI-Generated Suggestion:

AI identified the incorrect data type and suggested converting the tax value into a number.

Before:

javascript
const tax = "15";


After:

javascript
const tax = Number("15");


Manual Edits:

Added a console.assert() statement to verify that the final price is calculated correctly.

javascript
console.assert(result === 115, "Expected final price: 115");

Lessons Learned

Understanding data types is essential in JavaScript. Developers should validate and convert input values when numerical calculations are required. Using Number() prevents unexpected string concatenation in this example.

Project Summary

Total Bugs Investigated: 5

Bug Types Covered:

Syntax Error
Logical Error
Runtime Error
Off-by-one Error
Data Type Error

AI Assistance: AI was used to identify the root causes, explain the problems, and suggest appropriate fixes.

Manual Contributions: Manual edits included adding assertions, testing edge cases, handling exceptions, and validating program outputs.

Final Conclusion:

This project demonstrated how AI can assist developers during the debugging process. However, AI-generated suggestions must be reviewed, tested, and validated before being accepted. Combining AI assistance with manual debugging and testing improves code reliability and helps developers understand the underlying causes of software defects.
