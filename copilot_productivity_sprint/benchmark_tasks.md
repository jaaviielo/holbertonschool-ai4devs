Copilot Productivity Sprint – Benchmark Tasks
Introduction

This document defines three benchmark programming tasks for the Copilot Productivity Sprint.

The objective is to compare development productivity with and without GitHub Copilot by measuring completion time, code quality, and correctness.

All tasks will be implemented and tested using Python.

Task 1 - User CRUD Endpoint

Estimated Time: 20–30 minutes

Requirements:

Implement a simple user management API.
Create an endpoint to register new users.
Validate user names and email addresses.
Generate a unique ID for each user.
Return appropriate HTTP status codes.
Store users in memory.

Inputs:

json
{
    "name": "John Doe",
    "email": "john@example.com"
}


Outputs:

A successfully registered user:

json
{
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
}


Acceptance Criteria:

Returns HTTP 201 when a user is successfully created.
Returns HTTP 400 when the name or email is invalid.
Rejects duplicate email addresses.
Generates a unique ID for every user.
Returns the created user as JSON.
Task 2 - Data Processing and Filtering

Estimated Time: 15–20 minutes

Requirements:

Create a Python function that processes a list of employee records.
Filter employees based on their department.
Calculate the average salary of the filtered employees.
Return the filtered employee list and average salary.
Handle empty input lists.

Inputs:

python
employees = [
    {"name": "Alice", "department": "IT", "salary": 5000},
    {"name": "Bob", "department": "HR", "salary": 4000},
    {"name": "Charlie", "department": "IT", "salary": 6000},
    {"name": "David", "department": "HR", "salary": 4500}
]

department = "IT"


Outputs:

python
{
    "employees": [
        {"name": "Alice", "department": "IT", "salary": 5000},
        {"name": "Charlie", "department": "IT", "salary": 6000}
    ],
    "average_salary": 5500.0
}


Acceptance Criteria:

Returns only employees belonging to the requested department.
Calculates the correct average salary.
Returns an empty employee list when no employees match.
Returns an average salary of 0 when no employees match.
Handles an empty input list without errors.
Task 3 - Password Validation Utility

Estimated Time: 15–20 minutes

Requirements:

Create a Python function that validates passwords.
Passwords must contain at least 8 characters.
Passwords must contain at least one uppercase letter.
Passwords must contain at least one lowercase letter.
Passwords must contain at least one digit.
Passwords must contain at least one special character.
Return clear validation messages.

Inputs:

python
password = "StrongPass123!"


Outputs:

python
{
    "valid": True,
    "messages": ["Password meets all requirements."]
}


Acceptance Criteria:

Rejects passwords shorter than 8 characters.
Rejects passwords without uppercase letters.
Rejects passwords without lowercase letters.
Rejects passwords without digits.
Rejects passwords without special characters.
Accepts passwords satisfying all requirements.
Returns meaningful validation messages for invalid passwords.
Productivity Measurement

Each task will be completed twice:

Without GitHub Copilot (manual coding).
With GitHub Copilot (AI-assisted coding).

The following metrics will be recorded:

Task completion time.
Lines of code written.
Number of errors encountered.
Number of tests passed.
Code quality and readability.
Conclusion

These three benchmark tasks provide a varied set of programming challenges covering API development, data processing, and input validation.

They will be used to evaluate the impact of GitHub Copilot on software development productivity and code quality.
