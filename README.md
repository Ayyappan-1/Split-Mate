# SplitMate

**Shared Expense and Settlement Management System**

## Overview

SplitMate is a web-based application designed to help roommates, hostel residents, and small groups manage shared expenses and track individual financial contributions.

It provides a centralized platform for recording expenses, calculating individual shares, tracking outstanding dues, and managing payment verification within groups.

## Problem Statement

Managing shared expenses manually can lead to calculation errors, confusion about individual contributions, and difficulty tracking pending payments.

SplitMate aims to simplify this process through structured expense management and transparent settlement tracking.

## Planned Features

- User registration and authentication.
- Create and manage expense groups.
- Add and manage group members.
- Record shared expenses.
- Equal and custom expense splitting.
- Individual expense and balance tracking.
- Submit payment claims.
- Manual payment verification by group managers.
- Approve or reject payment claims.
- Track payment statuses and transaction history.
- Group settlement dashboard.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, FastAPI |
| Database | MySQL |
| Version Control | Git and GitHub |

## Project Structure

The project follows a separated frontend-backend architecture.

- `backend/` – Server-side application, API endpoints, business logic, database models, and validation.
- `frontend/` – User interface, styling, and client-side functionality.
- `database/` – Database design and supporting documentation.
- `docs/` – Project architecture and technical documentation.
## User Roles & Workflow

SplitMate defines two distinct roles within each expense group to keep tracking and verification clear:

### 1. Group Manager
- Creates expense groups and adds or manages members.
- Records shared expenses and assigns equal or custom splits.
- Reviews submitted payment claims and verifies them manually against external receipts (UPI, bank transfer, or cash).
- Approves or rejects payment claims to update member balances.

### 2. Group Member
- Views group expenses, individual shares, and pending dues.
- Completes payments externally outside the application.
- Submits payment claims with payment details for manager verification.
- Tracks claim approval status and personal settlement history.

### Settlement Workflow
1. **Expense Entry:** The Group Manager logs a shared bill and splits the cost among members.
2. **External Payment:** A Group Member views their pending due and pays the manager externally.
3. **Claim Submission:** The member submits a payment claim inside SplitMate.
4. **Manual Verification:** The manager verifies the payment and marks the claim as **Approved** or **Rejected**.




## Project Scope

- Payment verification is performed manually by authorized group managers.
- Members can view their dues and submit payment claims.
- Only authorized users can access their respective group information.
- Direct banking and UPI integration are outside the project scope.

## Project Status

**Status:** Initial setup and development planning.

SplitMate is currently under development. Features will be implemented and documented progressively.