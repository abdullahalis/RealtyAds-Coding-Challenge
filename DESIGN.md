# RealtyAds Coding Challenge

## Overview
This repository contains my solution to the RealtyAds coding challenge using **JavaScript with Node.js**. The solution reads local JSON files (`event_details.json` and `references.json`), performs joins, computes various statistics, and outputs a structured JSON result.

---

## Approach
- I focused on **single responsibility** by creating separate functions for each task.  
- To avoid repeated work, I perform a **single join** of the event details with references and reuse the result for all subsequent calculations.
- According to the match rule, it is possible for an event to be referenced by both `id_a` and `id_b`. To handle this, earliest date and minimum value calculations store names in an array, ensuring all possible reference names are considered.

---

## Tradeoffs
- For Task 1, I hard-coded the possible color values (`RED`, `GREEN`, `BLUE`) to match the expected output. While this is a form of hardcoding, the approach can easily be extended to include additional colors dynamically if needed.  
- The solution loads the full JSON data into memory. For larger datasets, a **streaming or asynchronous loading approach** would be more scalable.

---

## Extensions / Future Improvements
- Handle dynamic color sets rather than hardcoding.  
- Use streaming JSON parsing or database storage for very large datasets.  
- Add unit tests for each function to ensure correctness and maintainability.  

---

## Usage
1. clone this repository with:
```
git clone https://github.com/abdullahalis/RealtyAds-Coding-Challenge.git
cd RealtyAds-Coding-Challenge
```
2. Make sure Node is installed by running:
```
node -v
```
If it is not installed, you will have to install node at https://nodejs.org

3. Run the solutions.js file:
```
node solution.js
```