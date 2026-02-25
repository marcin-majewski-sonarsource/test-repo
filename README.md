# SonarQube Test Repository

This repository is designed to test SonarQube Cloud's GitHub scanning alerts feature.

## Purpose

This project contains intentional code issues to trigger SonarQube analysis:
- Security vulnerabilities (SQL injection, hardcoded credentials, eval usage)
- Code smells (duplicated code, high cognitive complexity, unused variables)
- Bugs (null pointer risks, incorrect comparisons)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the application:
   ```bash
   npm start
   ```

## SonarQube Integration

Connect this repository to SonarQube Cloud to see the scanning alerts in action.
