Reflection on AI-Assisted Debugging
Introduction

During this project, I used ChatGPT as an AI debugging assistant to identify, understand, and fix five different types of programming errors in Python, JavaScript, and C. The bugs included syntax errors, logical errors, runtime errors, off-by-one errors, and data type errors. My goal was to understand how AI can support developers during debugging and how important human validation is when applying suggested solutions.

AI Strengths

AI performed well when identifying common programming mistakes. The easiest bugs for AI to solve were the syntax error in Python, the logical error in JavaScript, and the off-by-one error in C. For example, AI quickly identified that a colon was missing from a Python if statement. It also recognized that the JavaScript program was subtracting tax instead of adding it.

AI provided clear explanations of the root causes and suggested practical fixes. This helped me understand not only what was wrong but also why the code behaved incorrectly. AI also helped me learn programming concepts such as array indexing, exception handling, and data type conversion.

AI Weaknesses

Although AI was helpful, its suggestions were not enough to complete the project automatically. One important limitation was that suggested fixes still needed to be executed and tested. AI could explain that a solution should work, but only running the programs could confirm the actual results.

For example, during the validation process, I encountered a command-line path error when compiling the C program. The problem was not in the corrected C code but in the directory path used in the terminal. This demonstrated that debugging also involves understanding the development environment.

I also learned that documentation must contain actual test results instead of simply stating that a fix should work.

Human Role

Human judgment was essential throughout the project. I had to review AI suggestions, create the corrected files, execute the programs, interpret terminal output, and verify the expected results.

I also needed to understand the difference between the original buggy snippets and the corrected versions. For example, in the division program, I tested both a valid division and division by zero to confirm that the new exception handling worked correctly.

AI provided guidance, but I was responsible for deciding whether the solutions were correct and whether they met the project requirements.

Conclusion

This project showed me that AI can make debugging faster by identifying common errors, explaining root causes, and suggesting possible solutions. However, AI is not a replacement for a developer's knowledge, experience, and critical thinking.

I believe AI is a valuable tool in real-world software development because it can reduce investigation time and help developers learn unfamiliar concepts. However, every suggested fix must be reviewed, tested, and validated.

My main lesson is that effective debugging combines AI assistance with human judgment. A developer should never assume that code is correct simply because an AI assistant suggested the solution. Testing and understanding the code remain essential responsibilities of the developer.
