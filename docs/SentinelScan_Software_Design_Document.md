# SentinelScan — Software Design Document (SDD)
### Network Vulnerability Scanner | Cybersecurity Web Application

---

## Cover Page

| Field              | Details                              |
|--------------------|--------------------------------------|
| **Project Name**   | SentinelScan                         |
| **Project Type**   | Cybersecurity Web Application        |
| **Document Type**  | Software Design Document (SDD)       |
| **Version**        | 1.0.0                                |
| **Status**         | Draft                                |
| **Author(s)**      | _[Author Name(s)]_                   |
| **GitHub Repo**    | _[Repository URL]_                   |
| **Last Updated**   | _[YYYY-MM-DD]_                       |
| **Contact**        | _[Email / LinkedIn]_                 |

---

## Version History

| Version | Date         | Author           | Description of Changes      |
|---------|--------------|------------------|-----------------------------|
| 1.0.0   | _YYYY-MM-DD_ | _[Author Name]_  | Initial document created    |
|         |              |                  |                             |

---

## Table of Contents

1. [Introduction](#1-introduction)
   - 1.1 [Purpose](#11-purpose)
   - 1.2 [Background](#12-background)
   - 1.3 [Motivation](#13-motivation)
   - 1.4 [Project Goals](#14-project-goals)
2. [Project Overview](#2-project-overview)
3. [Problem Statement](#3-problem-statement)
4. [Objectives](#4-objectives)
5. [Scope](#5-scope)
   - 5.1 [In Scope](#51-in-scope)
   - 5.2 [Out of Scope](#52-out-of-scope)
6. [Functional Requirements](#6-functional-requirements)
7. [Non-Functional Requirements](#7-non-functional-requirements)
8. [Technology Stack](#8-technology-stack)
9. [System Architecture](#9-system-architecture)
10. [High-Level Workflow](#10-high-level-workflow)
11. [User Roles & Permissions](#11-user-roles--permissions)
12. [User Journey / Application Workflow](#12-user-journey--application-workflow)
13. [Project Folder Structure](#13-project-folder-structure)
14. [Frontend Design Documentation](#14-frontend-design-documentation)
    - 14.1 [Login Page](#141-login-page)
    - 14.2 [Register Page](#142-register-page)
    - 14.3 [Dashboard Page](#143-dashboard-page)
    - 14.4 [New Scan Page](#144-new-scan-page)
    - 14.5 [Results Page](#145-results-page)
    - 14.6 [History Page](#146-history-page)
    - 14.7 [Reports Page](#147-reports-page)
    - 14.8 [Profile Page](#148-profile-page)
    - 14.9 [Settings Page](#149-settings-page)
15. [Backend Design Documentation](#15-backend-design-documentation)
    - 15.1 [Authentication Module](#151-authentication-module)
    - 15.2 [Scan Module](#152-scan-module)
    - 15.3 [Risk Assessment Module](#153-risk-assessment-module)
    - 15.4 [Report Generation Module](#154-report-generation-module)
    - 15.5 [History Module](#155-history-module)
    - 15.6 [Profile Module](#156-profile-module)
16. [API Documentation](#16-api-documentation)
17. [Database Design](#17-database-design)
18. [Risk Assessment Logic](#18-risk-assessment-logic)
19. [Report Generation Workflow](#19-report-generation-workflow)
20. [Security Features](#20-security-features)
21. [Error Handling Strategy](#21-error-handling-strategy)
22. [Testing Strategy](#22-testing-strategy)
23. [Deployment Guide](#23-deployment-guide)
24. [Future Enhancements](#24-future-enhancements)
25. [References](#25-references)
26. [Appendix](#26-appendix)

---

## 1. Introduction
### 1.1 Purpose

The purpose of this Software Design Document (SDD) is to provide a comprehensive technical specification for the development of SentinelScan, a web-based Network Vulnerability Scanner. This document serves as a reference for the system's architecture, functional and non-functional requirements, design decisions, workflows, and implementation strategy.

The SDD is intended to guide the development process by documenting the application's structure, modules, interfaces, and expected behavior. It also serves as a reference for future maintenance, feature enhancements, testing, deployment, and collaboration, ensuring consistency throughout the software development lifecycle.

### 1.2 Background

With the increasing reliance on interconnected systems and internet-facing applications, organizations must regularly assess the security posture of their networks to identify potential vulnerabilities before they can be exploited. Traditional network scanning tools such as Nmap provide powerful scanning capabilities but primarily operate through command-line interfaces, which may be less accessible to users seeking centralized management, historical tracking, and visual analysis.

SentinelScan is designed to address this need by providing a modern web-based platform that integrates network scanning capabilities with an intuitive user interface. The application enables users to perform network scans, analyze detected services and open ports, assess potential security risks, generate downloadable reports, and maintain a history of previous scans within a single centralized dashboard.

By combining industry-standard technologies such as React, Express.js, Firebase, and Nmap, SentinelScan aims to provide a practical and user-friendly solution for network reconnaissance and basic vulnerability assessment while demonstrating modern full-stack software architecture and secure development practices.

### 1.3 Motivation

The motivation behind developing SentinelScan is to bridge the gap between powerful command-line network scanning tools and user-friendly web applications. While tools such as Nmap provide extensive network discovery and security assessment capabilities, they require users to have familiarity with command-line operations and do not inherently provide centralized dashboards, historical tracking, or visual analytics.

This project aims to combine the reliability of established network scanning techniques with the usability of a modern web application. In addition to strengthening practical knowledge of cybersecurity concepts, the project serves as an opportunity to implement a scalable full-stack architecture, integrate third-party security tools, and apply secure software development practices in a real-world scenario.

SentinelScan is also intended to serve as a portfolio-quality project that demonstrates proficiency in frontend development, backend development, API design, database integration, authentication, report generation, and cybersecurity tool integration.

### 1.4 Project Goals

The primary goals of the SentinelScan project are:

- Develop a secure, responsive, and user-friendly web application for performing network vulnerability scans.

- Integrate the Nmap network scanning engine with a modern web interface to simplify the network scanning process.

- Provide detailed scan results, including open ports, running services, operating system detection, and service version information.

- Implement a risk assessment mechanism that analyzes scan results and assigns an overall security risk score based on detected services and network exposure.

- Generate downloadable reports in multiple formats to facilitate documentation and analysis of scan results.

- Maintain a centralized history of previous scans, allowing users to review, search, and compare past network assessments.

- Build a modular, scalable, and maintainable full-stack application using modern web technologies and industry best practices.

- Demonstrate practical implementation of authentication, RESTful API development, database integration, and secure software architecture.

- Establish a strong foundation for future enhancements such as CVE integration, scheduled scans, AI-assisted security recommendations, and multi-user collaboration.

## 2. Project Overview

> _[Give a concise, high-level description of what SentinelScan is. Describe the application type (web app), its core functionality (scanning, risk assessment, reporting), the target users, and what differentiates it from existing tools. Think of this as an executive summary of the project.]_

---

## 3. Problem Statement

> _[Clearly articulate the problem that SentinelScan is solving. Describe the pain points experienced by network administrators, security teams, or developers — such as lack of accessible scanning tools, difficulty interpreting raw scan results, or absence of consolidated reporting — and how this application addresses those problems.]_

---

## 4. Objectives

> _[List specific, measurable objectives for the project. These are more concrete than goals and define what the system must achieve technically and functionally.]_

- Objective 1: _[e.g., Allow authenticated users to initiate scans against target IP addresses or domains]_
- Objective 2: _[e.g., Automatically classify discovered vulnerabilities by severity using a defined risk scoring model]_
- Objective 3: _[...]_
- Objective 4: _[...]_

---

## 5. Scope

### 5.1 In Scope

> _[List all features, modules, and functionality that are explicitly included in this project.]_

- _[Feature / Module 1]_
- _[Feature / Module 2]_
- _[...]_

### 5.2 Out of Scope

> _[List all items that are explicitly excluded from the current version. This helps prevent scope creep and sets clear expectations.]_

- _[Excluded Feature 1 — e.g., Mobile application (iOS/Android)]_
- _[Excluded Feature 2 — e.g., Real-time collaborative scanning sessions]_
- _[...]_

---

## 6. Functional Requirements

> _[List the functional requirements of the system. These describe what the system **must do**. Use a tabular format or numbered list. Optionally reference use cases or user stories.]_

| ID    | Requirement Description                                             | Priority  |
|-------|---------------------------------------------------------------------|-----------|
| FR-01 | _[e.g., The system shall allow users to register and log in]_       | High      |
| FR-02 | _[e.g., The system shall allow users to initiate a network scan]_   | High      |
| FR-03 | _[...]_                                                             | Medium    |
| FR-04 | _[...]_                                                             | Low       |

---

## 7. Non-Functional Requirements

> _[List the non-functional requirements (NFRs). These describe **how** the system performs, covering quality attributes like performance, security, scalability, and usability.]_

| ID     | Category        | Requirement Description                                             |
|--------|-----------------|---------------------------------------------------------------------|
| NFR-01 | Performance     | _[e.g., Scan results should load within X seconds for standard scans]_ |
| NFR-02 | Security        | _[e.g., All API endpoints must require JWT authentication]_         |
| NFR-03 | Scalability     | _[...]_                                                             |
| NFR-04 | Usability       | _[...]_                                                             |
| NFR-05 | Reliability     | _[...]_                                                             |

---

## 8. Technology Stack

> _[Document every technology used in the project — both frontend and backend — along with the rationale for each choice.]_

### 8.1 Frontend

| Technology     | Version    | Purpose / Reason for Choice    |
|----------------|------------|--------------------------------|
| _[e.g., React]_| _[v18.x]_  | _[Component-based UI library]_ |
| _[...]_        |            |                                |

### 8.2 Backend

| Technology          | Version    | Purpose / Reason for Choice  |
|---------------------|------------|------------------------------|
| _[e.g., Django]_    | _[...]_    | _[...]_                      |
| _[e.g., Python]_    | _[...]_    | _[...]_                      |

### 8.3 Database

| Technology          | Version    | Purpose / Reason for Choice  |
|---------------------|------------|------------------------------|
| _[e.g., PostgreSQL]_| _[...]_    | _[...]_                      |

### 8.4 Tools & DevOps

| Tool / Service     | Purpose                                      |
|--------------------|----------------------------------------------|
| _[e.g., Docker]_   | _[Containerization and local development]_   |
| _[e.g., GitHub]_   | _[Version control and CI/CD]_                |
| _[...]_            |                                              |

---

## 9. System Architecture

> _[Describe the overall architectural pattern of the application (e.g., Client-Server, Monolithic, Microservices, MVC, REST API). Explain how the major components interact. Include an architecture diagram reference from the Appendix.]_

### 9.1 Architectural Pattern

> _[e.g., SentinelScan follows a three-tier architecture: Presentation Layer (React frontend), Application Layer (Python/Django REST API), and Data Layer (PostgreSQL database).]_

### 9.2 Component Interaction Overview

> _[Describe how the frontend communicates with the backend, how the backend interacts with the scanner engine, and how data flows to and from the database.]_

### 9.3 Architecture Diagram

> _[Reference the diagram in the Appendix. Example: "See Appendix A — Architecture Diagram"]_

---

## 10. High-Level Workflow

> _[Describe the end-to-end flow of the application from a user's perspective — from logging in, initiating a scan, receiving results, to generating a report. Use a numbered sequence or a flowchart reference.]_

1. _[Step 1: User authenticates via the Login page]_
2. _[Step 2: User navigates to the New Scan page and enters target details]_
3. _[Step 3: Backend initiates the scan using the scanning engine]_
4. _[Step 4: ...]_
5. _[Step 5: Results are stored in the database and displayed on the Results page]_
6. _[Step 6: User downloads or exports the generated report]_

> _[Reference the High-Level Workflow Diagram in the Appendix.]_

---

## 11. User Roles & Permissions

> _[Define the user roles in the system and what each role is permitted to do. Use a matrix or table.]_

| Permission / Feature         | Guest | Authenticated User | Admin |
|------------------------------|-------|--------------------|-------|
| View landing / login page    | ✅    | ✅                 | ✅    |
| Register an account          | ✅    | —                  | —     |
| Initiate a scan              | ❌    | ✅                 | ✅    |
| View scan results            | ❌    | ✅ (own only)      | ✅    |
| Export reports               | ❌    | ✅                 | ✅    |
| Manage user accounts         | ❌    | ❌                 | ✅    |
| _[Add more rows as needed]_  |       |                    |       |

---

## 12. User Journey / Application Workflow

> _[Map the typical user journeys through the application. Cover the primary paths a user can follow, including decision points and alternate flows. Each journey should be described as a numbered sequence.]_

### 12.1 New User Registration & First Scan

1. _[Step 1: ...]_
2. _[Step 2: ...]_

### 12.2 Returning User — Initiating a Scan

1. _[Step 1: ...]_
2. _[Step 2: ...]_

### 12.3 Viewing Reports & History

1. _[Step 1: ...]_
2. _[Step 2: ...]_

---

## 13. Project Folder Structure

> _[Document the directory layout of the project repository. Explain the purpose of each main directory and key files.]_

```
SentinelScan/
├── frontend/                    # React frontend application
│   ├── public/                  # Static assets
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   ├── pages/               # Page-level components (Login, Dashboard, etc.)
│   │   ├── services/            # API service layer
│   │   ├── hooks/               # Custom React hooks
│   │   ├── context/             # Global state / context providers
│   │   ├── utils/               # Utility / helper functions
│   │   └── assets/              # Images, icons, fonts
│   └── package.json
│
├── backend/                     # Python / Django backend
│   ├── api/                     # REST API app
│   │   ├── models/              # Database models
│   │   ├── views/               # API view handlers
│   │   ├── serializers/         # DRF serializers
│   │   ├── urls/                # URL routing
│   │   └── tests/               # Unit and integration tests
│   ├── scanner/                 # Scanning engine integration
│   ├── reports/                 # Report generation module
│   ├── config/                  # Django settings
│   └── manage.py
│
├── docs/                        # Project documentation
│   └── SentinelScan_Software_Design_Document.md
│
├── .env.example                 # Environment variable template
├── docker-compose.yml           # Docker configuration
├── README.md                    # Project overview and setup guide
└── .gitignore
```

> _[Update this structure as the project evolves. Add or remove directories to reflect the actual repository layout.]_

---

## 14. Frontend Design Documentation

> _[Document the design and behavior of every page in the frontend. Each page section follows a consistent structure for ease of reference.]_

---

### 14.1 Login Page

**Route:** `/login`

#### Purpose
> _[Describe the purpose of the Login page and its role in the application.]_

#### UI Components
> _[List all UI components present on this page — e.g., header/logo, form, input fields, buttons, links, toast notifications.]_

- _[Component 1]_
- _[Component 2]_

#### User Actions
> _[List all actions a user can perform on this page.]_

- _[e.g., Submit login credentials]_
- _[e.g., Navigate to the Register page]_
- _[e.g., Click "Forgot Password"]_

#### Input Fields

| Field Name  | Type     | Required | Description              |
|-------------|----------|----------|--------------------------|
| Email       | email    | Yes      | _[User's email address]_ |
| Password    | password | Yes      | _[User's password]_      |

#### Validations
> _[List all client-side and server-side validations applied to inputs on this page.]_

- _[e.g., Email must be in valid format]_
- _[e.g., Password must not be empty]_
- _[e.g., Display error message on invalid credentials]_

#### Navigation
> _[Describe where the user is redirected on success or failure, and what other navigation links are present.]_

- On success → _[e.g., Redirect to Dashboard]_
- On failure → _[e.g., Display inline error message]_

#### Backend APIs Used

| Method | Endpoint             | Description              |
|--------|----------------------|--------------------------|
| POST   | `/api/auth/login/`   | _[Authenticate user]_    |

#### Future Improvements
> _[List potential future improvements for this page, such as OAuth login, biometric login, CAPTCHA, etc.]_

- _[Improvement 1]_

---

### 14.2 Register Page

**Route:** `/register`

#### Purpose
> _[Describe the purpose of the Register page.]_

#### UI Components
- _[Component 1]_
- _[Component 2]_

#### User Actions
- _[Action 1]_
- _[Action 2]_

#### Input Fields

| Field Name       | Type     | Required | Description                    |
|------------------|----------|----------|--------------------------------|
| Full Name        | text     | Yes      | _[User's full name]_           |
| Email            | email    | Yes      | _[User's email address]_       |
| Password         | password | Yes      | _[Chosen password]_            |
| Confirm Password | password | Yes      | _[Re-entered password]_        |

#### Validations
- _[e.g., Password and Confirm Password must match]_
- _[e.g., Email must not already be registered]_
- _[e.g., Password must meet minimum complexity requirements]_

#### Navigation
- On success → _[e.g., Redirect to Login or Dashboard]_
- On failure → _[e.g., Display field-level error messages]_

#### Backend APIs Used

| Method | Endpoint               | Description               |
|--------|------------------------|---------------------------|
| POST   | `/api/auth/register/`  | _[Create new user account]_ |

#### Future Improvements
- _[Improvement 1]_

---

### 14.3 Dashboard Page

**Route:** `/dashboard`

#### Purpose
> _[Describe what the Dashboard provides to the user — overview of recent scans, statistics, quick actions, etc.]_

#### UI Components
- _[e.g., Summary cards (Total Scans, Vulnerabilities Found, Risk Score)]_
- _[e.g., Recent Scans table]_
- _[e.g., Vulnerability severity chart / graph]_
- _[e.g., Quick action buttons (New Scan, View Reports)]_

#### User Actions
- _[Action 1]_
- _[Action 2]_

#### Input Fields
> _[None — or list any filter/search fields present on the dashboard.]_

#### Validations
> _[List any validations applicable to dashboard interactions, such as date range filters.]_

#### Navigation
- _[e.g., "New Scan" button → New Scan Page]_
- _[e.g., Clicking a scan row → Results Page]_

#### Backend APIs Used

| Method | Endpoint                    | Description                     |
|--------|-----------------------------|---------------------------------|
| GET    | `/api/scans/recent/`        | _[Fetch recent scans]_          |
| GET    | `/api/dashboard/summary/`   | _[Fetch summary statistics]_    |

#### Future Improvements
- _[Improvement 1]_

---

### 14.4 New Scan Page

**Route:** `/scan/new`

#### Purpose
> _[Describe the purpose of this page — where users configure and initiate a new vulnerability scan.]_

#### UI Components
- _[Component 1]_
- _[Component 2]_

#### User Actions
- _[e.g., Enter target IP / domain]_
- _[e.g., Select scan type or depth]_
- _[e.g., Submit scan request]_

#### Input Fields

| Field Name     | Type   | Required | Description                                  |
|----------------|--------|----------|----------------------------------------------|
| Target         | text   | Yes      | _[IP address or domain name to scan]_        |
| Scan Type      | select | Yes      | _[e.g., Quick / Full / Custom]_              |
| Scan Name      | text   | No       | _[Optional label for this scan session]_     |
| Notes          | textarea | No     | _[Optional notes about this scan]_           |

#### Validations
- _[e.g., Target must be a valid IP address or resolvable domain]_
- _[e.g., Scan type must be selected before submission]_

#### Navigation
- On success → _[e.g., Redirect to Results page for this scan]_
- On failure → _[e.g., Display error with reason]_

#### Backend APIs Used

| Method | Endpoint             | Description                |
|--------|----------------------|----------------------------|
| POST   | `/api/scans/start/`  | _[Initiate a new scan]_    |

#### Future Improvements
- _[e.g., Scan scheduling (run at a specific time)]_
- _[e.g., Target group scanning (multiple hosts)]_

---

### 14.5 Results Page

**Route:** `/scan/:id/results`

#### Purpose
> _[Describe the Results page — where discovered open ports, services, and vulnerabilities are displayed for a specific scan.]_

#### UI Components
- _[e.g., Scan metadata header (target, scan date, duration)]_
- _[e.g., Vulnerability list with severity badges]_
- _[e.g., Open ports table]_
- _[e.g., Risk score summary panel]_
- _[e.g., Export / Download button]_

#### User Actions
- _[e.g., Filter vulnerabilities by severity]_
- _[e.g., Export results as PDF or CSV]_
- _[e.g., Navigate back to Dashboard]_

#### Input Fields

| Field Name   | Type   | Required | Description                   |
|--------------|--------|----------|-------------------------------|
| Severity Filter | select | No    | _[Filter by Critical/High/Medium/Low/Info]_ |

#### Validations
> _[e.g., Ensure scan ID is valid and belongs to the authenticated user before displaying results.]_

#### Navigation
- _[e.g., "Download Report" → Report Generation]_
- _[e.g., Breadcrumb → Dashboard]_

#### Backend APIs Used

| Method | Endpoint                      | Description                          |
|--------|-------------------------------|--------------------------------------|
| GET    | `/api/scans/:id/results/`     | _[Fetch results for a specific scan]_ |
| POST   | `/api/reports/generate/`      | _[Trigger report generation]_         |

#### Future Improvements
- _[e.g., Interactive vulnerability detail panel / modal]_
- _[e.g., CVE lookup integration directly in results view]_

---

### 14.6 History Page

**Route:** `/history`

#### Purpose
> _[Describe the History page — a log of all past scans initiated by the user, with filtering and sorting capabilities.]_

#### UI Components
- _[e.g., Scans data table (columns: Scan ID, Target, Date, Status, Risk Level, Actions)]_
- _[e.g., Search / filter bar]_
- _[e.g., Pagination controls]_

#### User Actions
- _[e.g., Search scans by target or date]_
- _[e.g., Click a scan to view results]_
- _[e.g., Delete a scan entry]_

#### Input Fields

| Field Name   | Type   | Required | Description                |
|--------------|--------|----------|----------------------------|
| Search Query | text   | No       | _[Filter scans by target]_ |
| Date Range   | date   | No       | _[Filter by date range]_   |

#### Validations
> _[e.g., Date range end must be after start date.]_

#### Navigation
- _[e.g., Click row → Results Page for that scan]_

#### Backend APIs Used

| Method | Endpoint              | Description                |
|--------|-----------------------|----------------------------|
| GET    | `/api/scans/history/` | _[Fetch user's scan history]_ |
| DELETE | `/api/scans/:id/`     | _[Delete a specific scan record]_ |

#### Future Improvements
- _[e.g., Bulk delete or archive scans]_
- _[e.g., Export full scan history as CSV]_

---

### 14.7 Reports Page

**Route:** `/reports`

#### Purpose
> _[Describe the Reports page — where users can view, download, and manage generated scan reports.]_

#### UI Components
- _[e.g., Reports list table (Report Name, Scan Target, Generated Date, Format, Download)]_
- _[e.g., Generate new report button]_
- _[e.g., Format selector (PDF / CSV / JSON)]_

#### User Actions
- _[e.g., Download a report in the selected format]_
- _[e.g., Delete a report]_
- _[e.g., Generate a new report from an existing scan]_

#### Input Fields

| Field Name     | Type   | Required | Description                         |
|----------------|--------|----------|-------------------------------------|
| Report Format  | select | Yes      | _[PDF / CSV / JSON]_                |

#### Validations
> _[e.g., Report format must be selected before generation.]_

#### Navigation
- _[e.g., Download link → File download]_

#### Backend APIs Used

| Method | Endpoint                      | Description                       |
|--------|-------------------------------|-----------------------------------|
| GET    | `/api/reports/`               | _[Fetch all reports for user]_    |
| POST   | `/api/reports/generate/`      | _[Generate a new report]_         |
| DELETE | `/api/reports/:id/`           | _[Delete a report]_               |

#### Future Improvements
- _[e.g., Scheduled automatic report generation]_
- _[e.g., Email report delivery]_

---

### 14.8 Profile Page

**Route:** `/profile`

#### Purpose
> _[Describe the Profile page — where users can view and update their personal account information.]_

#### UI Components
- _[e.g., Profile picture / avatar upload]_
- _[e.g., Account information form]_
- _[e.g., Change password section]_

#### User Actions
- _[e.g., Update display name, email]_
- _[e.g., Upload a new profile picture]_
- _[e.g., Change password]_

#### Input Fields

| Field Name       | Type     | Required | Description                   |
|------------------|----------|----------|-------------------------------|
| Full Name        | text     | Yes      | _[User's display name]_       |
| Email            | email    | Yes      | _[User's email address]_      |
| Current Password | password | Yes      | _[For sensitive changes]_     |
| New Password     | password | No       | _[Updated password]_          |
| Confirm Password | password | No       | _[Must match New Password]_   |

#### Validations
- _[e.g., Email must be valid and not already in use]_
- _[e.g., New password and confirm password must match]_

#### Navigation
> _[Describe navigation links available on this page.]_

#### Backend APIs Used

| Method | Endpoint              | Description                    |
|--------|-----------------------|--------------------------------|
| GET    | `/api/profile/`       | _[Fetch current user profile]_ |
| PUT    | `/api/profile/update/`| _[Update user profile data]_   |

#### Future Improvements
- _[e.g., Two-factor authentication (2FA) setup]_
- _[e.g., API key management for programmatic access]_

---

### 14.9 Settings Page

**Route:** `/settings`

#### Purpose
> _[Describe the Settings page — application preferences, notification settings, scan defaults, etc.]_

#### UI Components
- _[e.g., Theme toggle (Light / Dark mode)]_
- _[e.g., Notification preferences toggles]_
- _[e.g., Default scan configuration options]_
- _[e.g., Account danger zone (Delete Account)]_

#### User Actions
- _[e.g., Toggle dark mode]_
- _[e.g., Enable / disable email notifications]_
- _[e.g., Request account deletion]_

#### Input Fields

| Field Name          | Type     | Required | Description                         |
|---------------------|----------|----------|-------------------------------------|
| Theme               | toggle   | No       | _[Light / Dark mode preference]_    |
| Email Notifications | toggle   | No       | _[Enable or disable]_               |
| Default Scan Type   | select   | No       | _[Quick / Full / Custom default]_   |

#### Validations
> _[e.g., Account deletion requires password re-confirmation.]_

#### Navigation
> _[Describe what links or redirects exist from this page.]_

#### Backend APIs Used

| Method | Endpoint                | Description                        |
|--------|-------------------------|------------------------------------|
| GET    | `/api/settings/`        | _[Fetch user settings]_            |
| PUT    | `/api/settings/update/` | _[Save updated settings]_          |

#### Future Improvements
- _[e.g., Import / export personal data (GDPR compliance)]_
- _[e.g., Audit log for user activity]_

---

## 15. Backend Design Documentation

> _[Document the backend architecture, module responsibilities, and internal design decisions.]_

---

### 15.1 Authentication Module

#### Responsibilities
> _[Describe what this module is responsible for — user registration, login, JWT token issuance, token refresh, logout, password management.]_

#### Key Functions / Methods

| Function Name        | Description                                    |
|----------------------|------------------------------------------------|
| `register_user()`    | _[Creates a new user account]_                 |
| `login_user()`       | _[Validates credentials, returns JWT token]_   |
| `refresh_token()`    | _[Issues a new access token using refresh token]_ |
| `logout_user()`      | _[Invalidates the user's session / token]_     |
| _[...]_              |                                                |

#### Security Considerations
> _[e.g., Passwords are hashed using bcrypt. Tokens expire after X minutes. Refresh tokens are rotated on use.]_

---

### 15.2 Scan Module

#### Responsibilities
> _[Describe what this module handles — accepting scan requests, invoking the scan engine (e.g., Nmap), polling for results, storing scan data.]_

#### Key Functions / Methods

| Function Name         | Description                                         |
|-----------------------|-----------------------------------------------------|
| `initiate_scan()`     | _[Starts a new scan job against the target]_        |
| `get_scan_status()`   | _[Returns the current status of a running scan]_    |
| `parse_scan_output()` | _[Parses raw scanner output into structured data]_  |
| `save_scan_results()` | _[Persists parsed results to the database]_         |

#### Scan Engine Integration
> _[Describe which scanner tool is used (e.g., Nmap, Masscan), how it is invoked (subprocess, library), and how output is captured and parsed.]_

---

### 15.3 Risk Assessment Module

#### Responsibilities
> _[Describe the role of this module — mapping discovered services and ports to known vulnerabilities, assigning severity scores, calculating an overall risk score.]_

#### Key Functions / Methods

| Function Name              | Description                                            |
|----------------------------|--------------------------------------------------------|
| `assess_risk()`            | _[Calculates risk score from scan results]_            |
| `map_cve()`                | _[Maps open services to known CVEs]_                   |
| `classify_severity()`      | _[Classifies vulnerabilities by severity level]_       |

#### Risk Scoring Model
> _[Describe the risk scoring methodology. E.g., CVSS-based scoring, custom severity mapping, weighted averages.]_

---

### 15.4 Report Generation Module

#### Responsibilities
> _[Describe what this module does — compiling scan results and risk assessments into structured, human-readable reports in multiple formats (PDF, CSV, JSON).]_

#### Key Functions / Methods

| Function Name           | Description                                             |
|-------------------------|---------------------------------------------------------|
| `generate_report()`     | _[Triggers report generation for a given scan]_         |
| `render_pdf()`          | _[Renders the report as a PDF file]_                    |
| `render_csv()`          | _[Exports results as a CSV file]_                       |

#### Report Formats Supported
- PDF
- CSV
- JSON
- _[Additional formats as planned]_

---

### 15.5 History Module

#### Responsibilities
> _[Describe what this module manages — storing, querying, filtering, and deleting historical scan records.]_

#### Key Functions / Methods

| Function Name          | Description                                          |
|------------------------|------------------------------------------------------|
| `get_scan_history()`   | _[Returns paginated scan history for a user]_        |
| `delete_scan()`        | _[Removes a scan record and associated data]_        |
| `filter_history()`     | _[Applies filters (date range, target) to history]_  |

---

### 15.6 Profile Module

#### Responsibilities
> _[Describe what this module handles — fetching and updating user profile data, managing user preferences.]_

#### Key Functions / Methods

| Function Name          | Description                                     |
|------------------------|-------------------------------------------------|
| `get_profile()`        | _[Returns user profile information]_            |
| `update_profile()`     | _[Updates user display name, email, avatar]_    |
| `change_password()`    | _[Securely updates the user's password]_        |

---

## 16. API Documentation

> _[Document all REST API endpoints. Group by module. For each endpoint, specify the method, URL, request body, request headers, and response format.]_

### 16.1 Authentication Endpoints

| Method | Endpoint                  | Auth Required | Description                         |
|--------|---------------------------|---------------|-------------------------------------|
| POST   | `/api/auth/register/`     | No            | _[Register a new user]_             |
| POST   | `/api/auth/login/`        | No            | _[Login and receive JWT tokens]_    |
| POST   | `/api/auth/refresh/`      | No            | _[Refresh access token]_            |
| POST   | `/api/auth/logout/`       | Yes           | _[Invalidate session]_              |

#### Example Request — POST `/api/auth/login/`

```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

#### Example Response — 200 OK

```json
{
  "access_token": "...",
  "refresh_token": "...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "full_name": "John Doe"
  }
}
```

---

### 16.2 Scan Endpoints

| Method | Endpoint                      | Auth Required | Description                          |
|--------|-------------------------------|---------------|--------------------------------------|
| POST   | `/api/scans/start/`           | Yes           | _[Initiate a new scan]_              |
| GET    | `/api/scans/:id/`             | Yes           | _[Get scan details]_                 |
| GET    | `/api/scans/:id/results/`     | Yes           | _[Get results for a scan]_           |
| GET    | `/api/scans/history/`         | Yes           | _[Get scan history for user]_        |
| DELETE | `/api/scans/:id/`             | Yes           | _[Delete a scan record]_             |

---

### 16.3 Report Endpoints

| Method | Endpoint                   | Auth Required | Description                        |
|--------|----------------------------|---------------|------------------------------------|
| POST   | `/api/reports/generate/`   | Yes           | _[Generate a report]_              |
| GET    | `/api/reports/`            | Yes           | _[List all reports]_               |
| GET    | `/api/reports/:id/`        | Yes           | _[Download a specific report]_     |
| DELETE | `/api/reports/:id/`        | Yes           | _[Delete a report]_                |

---

### 16.4 Profile & Settings Endpoints

| Method | Endpoint                   | Auth Required | Description                     |
|--------|----------------------------|---------------|---------------------------------|
| GET    | `/api/profile/`            | Yes           | _[Get current user profile]_    |
| PUT    | `/api/profile/update/`     | Yes           | _[Update user profile]_         |
| GET    | `/api/settings/`           | Yes           | _[Get user settings]_           |
| PUT    | `/api/settings/update/`    | Yes           | _[Update user settings]_        |

> _[Add full request/response examples for each endpoint as the API is finalized during development.]_

---

## 17. Database Design

> _[Document the database schema — all tables/collections, their fields, data types, constraints, and relationships between them.]_

### 17.1 Entity Relationship Overview

> _[Describe the high-level relationships between entities. Example: A User can have many Scans; a Scan has one set of Results; Results are used to generate Reports.]_

> _[Reference the full ER Diagram in the Appendix.]_

---

### 17.2 Table: Users

| Column Name    | Data Type     | Constraints           | Description                      |
|----------------|---------------|-----------------------|----------------------------------|
| id             | INTEGER       | PRIMARY KEY, AUTO INC | _[Unique user identifier]_       |
| full_name      | VARCHAR(255)  | NOT NULL              | _[User's display name]_          |
| email          | VARCHAR(255)  | UNIQUE, NOT NULL      | _[User's email address]_         |
| password_hash  | VARCHAR(255)  | NOT NULL              | _[Bcrypt hashed password]_       |
| role           | VARCHAR(50)   | DEFAULT 'user'        | _[User role: user / admin]_      |
| created_at     | TIMESTAMP     | NOT NULL              | _[Account creation timestamp]_   |
| updated_at     | TIMESTAMP     | NOT NULL              | _[Last update timestamp]_        |

---

### 17.3 Table: Scans

| Column Name    | Data Type     | Constraints           | Description                       |
|----------------|---------------|-----------------------|-----------------------------------|
| id             | INTEGER       | PRIMARY KEY, AUTO INC | _[Unique scan identifier]_        |
| user_id        | INTEGER       | FOREIGN KEY (Users)   | _[User who initiated the scan]_   |
| target         | VARCHAR(255)  | NOT NULL              | _[IP address or domain scanned]_  |
| scan_type      | VARCHAR(50)   | NOT NULL              | _[Quick / Full / Custom]_         |
| status         | VARCHAR(50)   | NOT NULL              | _[Pending / Running / Completed]_ |
| risk_score     | FLOAT         | NULLABLE              | _[Computed overall risk score]_   |
| started_at     | TIMESTAMP     | NOT NULL              | _[Scan start timestamp]_          |
| completed_at   | TIMESTAMP     | NULLABLE              | _[Scan completion timestamp]_     |

---

### 17.4 Table: Vulnerabilities

| Column Name    | Data Type     | Constraints            | Description                           |
|----------------|---------------|------------------------|---------------------------------------|
| id             | INTEGER       | PRIMARY KEY, AUTO INC  | _[Unique vulnerability identifier]_   |
| scan_id        | INTEGER       | FOREIGN KEY (Scans)    | _[Associated scan]_                   |
| port           | INTEGER       | NULLABLE               | _[Port number]_                       |
| service        | VARCHAR(100)  | NULLABLE               | _[Service running on port]_           |
| cve_id         | VARCHAR(50)   | NULLABLE               | _[CVE identifier if applicable]_      |
| severity       | VARCHAR(50)   | NOT NULL               | _[Critical / High / Medium / Low / Info]_ |
| description    | TEXT          | NULLABLE               | _[Vulnerability description]_         |

---

### 17.5 Table: Reports

| Column Name    | Data Type     | Constraints           | Description                       |
|----------------|---------------|-----------------------|-----------------------------------|
| id             | INTEGER       | PRIMARY KEY, AUTO INC | _[Unique report identifier]_      |
| scan_id        | INTEGER       | FOREIGN KEY (Scans)   | _[Associated scan]_               |
| user_id        | INTEGER       | FOREIGN KEY (Users)   | _[Report owner]_                  |
| format         | VARCHAR(10)   | NOT NULL              | _[PDF / CSV / JSON]_              |
| file_path      | VARCHAR(500)  | NOT NULL              | _[Path or URL to stored file]_    |
| generated_at   | TIMESTAMP     | NOT NULL              | _[Report generation timestamp]_   |

---

### 17.6 Table: Settings

| Column Name      | Data Type     | Constraints           | Description                    |
|------------------|---------------|-----------------------|--------------------------------|
| id               | INTEGER       | PRIMARY KEY, AUTO INC | _[Unique settings record]_     |
| user_id          | INTEGER       | FOREIGN KEY (Users)   | _[Associated user]_            |
| theme            | VARCHAR(10)   | DEFAULT 'light'       | _[UI theme preference]_        |
| email_notifs     | BOOLEAN       | DEFAULT TRUE          | _[Email notification toggle]_  |
| default_scan_type| VARCHAR(50)   | DEFAULT 'quick'       | _[Default scan type]_          |

> _[Add additional tables as the schema evolves. Reference the full Database Schema Diagram in the Appendix.]_

---

## 18. Risk Assessment Logic

> _[Describe in detail how SentinelScan assesses risk from raw scan data. This section must capture the complete logic from raw port/service discovery through to a final risk score.]_

### 18.1 Risk Classification Levels

| Severity Level | Score Range | Description                                        |
|----------------|-------------|----------------------------------------------------|
| Critical       | 9.0 – 10.0  | _[Immediately exploitable, severe impact]_         |
| High           | 7.0 – 8.9   | _[Significant risk, likely exploitable]_           |
| Medium         | 4.0 – 6.9   | _[Moderate risk, requires specific conditions]_    |
| Low            | 1.0 – 3.9   | _[Minimal risk, limited impact]_                   |
| Informational  | 0.0         | _[No direct risk, informational findings only]_    |

### 18.2 Scoring Methodology

> _[Describe the algorithm used to calculate the overall risk score for a scan. E.g., CVSS v3 base score mapping, weighted average of vulnerabilities, maximum severity propagation, etc.]_

### 18.3 CVE Mapping

> _[Describe how discovered ports and services are mapped to CVE entries — e.g., using a local database, NVD API lookups, or a pre-populated mapping table.]_

### 18.4 Risk Score Calculation Formula

> _[Provide the formula or pseudocode used to compute the final risk score. Example:]_

```
Overall Risk Score = weighted_sum(severity_scores) / total_findings
```

> _[Expand on the formula with weights assigned to each severity level and any normalization applied.]_

---

## 19. Report Generation Workflow

> _[Describe the end-to-end process for generating a report — from user request to downloadable file.]_

### 19.1 Workflow Steps

1. _[Step 1: User requests report from the Results or Reports page]_
2. _[Step 2: Backend fetches scan results and risk assessment data from the database]_
3. _[Step 3: Report template is populated with scan metadata, vulnerability details, and risk scores]_
4. _[Step 4: Report is rendered in the requested format (PDF / CSV / JSON)]_
5. _[Step 5: File is stored on the server or cloud storage]_
6. _[Step 6: Download URL is returned to the frontend]_

### 19.2 Report Contents

> _[List all sections and data points included in a generated report.]_

- _[e.g., Executive Summary]_
- _[e.g., Scan Metadata (Target, Date, Duration)]_
- _[e.g., Vulnerability Details Table]_
- _[e.g., Risk Score Summary]_
- _[e.g., Recommendations]_

### 19.3 Report Storage

> _[Describe where generated reports are stored — local filesystem, AWS S3, Google Cloud Storage, etc. — and how they are served for download.]_

---

## 20. Security Features

> _[Document all security measures implemented across the application.]_

| Security Feature              | Implementation Detail                                         |
|-------------------------------|---------------------------------------------------------------|
| Authentication                | _[JWT-based authentication with access and refresh tokens]_   |
| Password Hashing              | _[bcrypt with salt rounds]_                                   |
| HTTPS                         | _[Enforced in production via TLS/SSL]_                        |
| CORS Policy                   | _[Restrict to allowed origins only]_                          |
| Input Sanitization            | _[Prevent SQL injection and XSS via backend validation]_      |
| Authorization Checks          | _[Ensure users can only access their own data]_               |
| Rate Limiting                 | _[Limit API requests per user to prevent abuse]_              |
| Token Expiry & Rotation       | _[Short-lived access tokens, rotated refresh tokens]_         |
| Environment Variable Secrets  | _[API keys and secrets stored in .env, never in source code]_ |
| _[Additional feature]_        | _[...]_                                                       |

---

## 21. Error Handling Strategy

> _[Describe the strategy for handling errors consistently across both the frontend and backend.]_

### 21.1 Frontend Error Handling

> _[e.g., Global error boundary for React, toast notifications for API errors, redirect to login on 401 responses.]_

### 21.2 Backend Error Handling

> _[e.g., Global exception handler, standardized error response format for all API errors.]_

#### Standard API Error Response Format

```json
{
  "error": true,
  "status_code": 400,
  "message": "Validation failed",
  "details": {
    "field": "email",
    "issue": "Invalid email format"
  }
}
```

### 21.3 HTTP Status Codes Used

| Status Code | Meaning                  | When Used                                        |
|-------------|--------------------------|--------------------------------------------------|
| 200         | OK                       | _[Successful GET or PUT requests]_               |
| 201         | Created                  | _[Successful POST (resource created)]_           |
| 400         | Bad Request              | _[Validation errors, malformed input]_           |
| 401         | Unauthorized             | _[Missing or invalid authentication token]_      |
| 403         | Forbidden                | _[User lacks permission for this resource]_      |
| 404         | Not Found                | _[Resource does not exist]_                      |
| 500         | Internal Server Error    | _[Unexpected server-side errors]_                |

---

## 22. Testing Strategy

> _[Define the testing approach across all layers of the application.]_

### 22.1 Testing Levels

| Level              | Scope                              | Tooling                        |
|--------------------|------------------------------------|--------------------------------|
| Unit Testing       | _[Individual functions / methods]_ | _[e.g., Jest, Pytest]_         |
| Integration Testing| _[API endpoints, DB interactions]_ | _[e.g., Pytest, Supertest]_    |
| End-to-End Testing | _[Full user flows via browser]_    | _[e.g., Cypress, Playwright]_  |
| Security Testing   | _[Input validation, auth bypass]_  | _[e.g., OWASP ZAP, Bandit]_   |

### 22.2 Key Test Cases

> _[List the critical test cases to be written. These should cover functional correctness, edge cases, and security scenarios.]_

- _[TC-01: User can register with valid credentials]_
- _[TC-02: System rejects registration with duplicate email]_
- _[TC-03: Authenticated user can initiate a scan]_
- _[TC-04: Unauthenticated user is denied access to scan endpoints]_
- _[TC-05: Risk score is computed correctly for a known set of results]_
- _[TC-06: ...]_

### 22.3 Test Coverage Targets

> _[Define the minimum test coverage targets for the project.]_

- Backend unit tests: _[e.g., ≥ 80% line coverage]_
- Frontend unit tests: _[e.g., ≥ 70% component coverage]_

---

## 23. Deployment Guide

> _[Provide step-by-step instructions for deploying SentinelScan in different environments.]_

### 23.1 Prerequisites

> _[List all prerequisites — e.g., Docker, Node.js, Python, PostgreSQL, environment variables.]_

- _[Prerequisite 1]_
- _[Prerequisite 2]_

### 23.2 Environment Variables

> _[List all required environment variables and their purpose. Do not include actual secret values.]_

| Variable Name         | Description                              |
|-----------------------|------------------------------------------|
| `DATABASE_URL`        | _[PostgreSQL connection string]_         |
| `SECRET_KEY`          | _[Django / application secret key]_      |
| `JWT_SECRET`          | _[JWT signing secret]_                   |
| `FRONTEND_URL`        | _[Allowed CORS origin]_                  |
| _[...]_               |                                          |

### 23.3 Local Development Setup

```bash
# Step 1: Clone the repository
git clone <repository-url>
cd SentinelScan

# Step 2: [Add subsequent setup steps here]
```

### 23.4 Production Deployment

> _[Describe the production deployment process — e.g., Docker Compose, cloud platform (AWS, GCP, Railway, Render), CI/CD pipeline.]_

### 23.5 CI/CD Pipeline

> _[Describe the continuous integration and deployment pipeline — e.g., GitHub Actions workflows for linting, testing, building, and deploying.]_

---

## 24. Future Enhancements

> _[List planned features and improvements that are out of scope for the current version but intended for future development cycles.]_

| Priority | Enhancement                                              | Description                                       |
|----------|----------------------------------------------------------|---------------------------------------------------|
| High     | _[e.g., Scheduled / recurring scans]_                   | _[Allow scans to run on a defined schedule]_      |
| High     | _[e.g., Email report delivery]_                         | _[Send generated reports to user's email]_        |
| Medium   | _[e.g., Multi-target / subnet scanning]_                | _[Scan a range of IPs in one session]_            |
| Medium   | _[e.g., CVE database integration (NVD API)]_            | _[Live CVE lookups against NVD]_                  |
| Low      | _[e.g., Mobile application]_                            | _[React Native or PWA mobile version]_            |
| Low      | _[e.g., AI-generated remediation suggestions]_          | _[LLM-powered fix recommendations]_               |
| Low      | _[e.g., Team / organization scan sharing]_              | _[Multi-user workspace for enterprise use]_       |

---

## 25. References

> _[List all external references, tools, standards, and resources cited or used in the design of SentinelScan.]_

- _[Ref 1: Nmap Documentation — https://nmap.org/docs.html]_
- _[Ref 2: OWASP Top Ten — https://owasp.org/Top10/]_
- _[Ref 3: CVSS v3.1 Specification — https://www.first.org/cvss/specification-document]_
- _[Ref 4: NIST National Vulnerability Database (NVD) — https://nvd.nist.gov/]_
- _[Ref 5: ...]_

---

## 26. Appendix

---

### Appendix A — Architecture Diagrams

> _[Insert or reference architecture diagrams here. Include component diagrams, deployment diagrams, and cloud architecture diagrams as they are created.]_

```
[ Architecture Diagram Placeholder ]
```

---

### Appendix B — Data Flow Diagrams

> _[Insert or reference DFDs showing how data enters, is processed, and moves through the system — from user input to database storage and report output.]_

```
[ Data Flow Diagram Placeholder ]
```

---

### Appendix C — Database Schema

> _[Insert a visual Entity Relationship Diagram (ERD) here. Tools: dbdiagram.io, draw.io, Lucidchart, etc.]_

```
[ ER Diagram Placeholder ]
```

---

### Appendix D — API Flow Diagrams

> _[Insert sequence diagrams or API flow charts showing the request/response lifecycle for key operations — login, scan initiation, report generation.]_

```
[ API Flow Diagram Placeholder ]
```

---

### Appendix E — Screenshots

> _[Add annotated screenshots of the application's UI pages once the frontend is implemented. Include screenshots of each page documented in Section 14.]_

| Page       | Screenshot |
|------------|------------|
| Login      | _[Placeholder]_ |
| Dashboard  | _[Placeholder]_ |
| New Scan   | _[Placeholder]_ |
| Results    | _[Placeholder]_ |
| Reports    | _[Placeholder]_ |
| History    | _[Placeholder]_ |
| Profile    | _[Placeholder]_ |
| Settings   | _[Placeholder]_ |

---

### Appendix F — Change Log

> _[Record all significant changes to this document. This table should be kept in sync with the Version History table at the top of the document.]_

| Version | Date         | Author           | Summary of Changes           |
|---------|--------------|------------------|------------------------------|
| 1.0.0   | _YYYY-MM-DD_ | _[Author Name]_  | Initial SDD template created |
|         |              |                  |                              |

---

*End of Document — SentinelScan Software Design Document v1.0.0*
