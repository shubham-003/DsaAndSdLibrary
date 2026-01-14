# Project Structure

This document describes the organization of the DsaAndSdLibrary project, including the separation of frontend and backend modules for future scalability.

## Overview

The project is organized into separate frontend and backend modules to facilitate future separation into independent repositories if needed.

## Directory Structure

```
DsaAndSdLibrary/
├── backend/                          # Backend module (for future separation)
│   └── src/
│       └── main/
│           ├── java/
│           │   └── com/dsa/library/ # All Java source files
│           └── resources/
│               └── application.properties
│
├── frontend/                         # Frontend module (for future separation)
│   └── src/
│       ├── html/                     # HTML templates
│       │   └── index.html
│       ├── css/                      # Stylesheets
│       │   └── styles.css
│       ├── js/                       # JavaScript files
│       │   └── app.js
│       └── assets/                   # Static assets (images, etc.)
│
├── src/                              # Active Spring Boot source (current working directory)
│   └── main/
│       ├── java/
│       │   └── com/dsa/library/      # Java source files (used by Maven)
│       └── resources/
│           ├── application.properties
│           ├── static/               # Static resources served by Spring Boot
│           │   ├── css/
│           │   │   └── styles.css
│           │   └── js/
│           │       └── app.js
│           └── templates/            # Thymeleaf templates
│               └── index.html
│
├── data/                             # JSON file storage
├── pom.xml                           # Maven configuration
├── README.md                         # Project overview
├── DEVELOPMENT_LOG.md                # Development history
├── SYSTEM_DESIGN_LOG.md              # System design documentation
└── PROJECT_STRUCTURE.md              # This file
```

## Module Organization

### Frontend Module (`frontend/`)

The frontend module contains all client-side code:
- **HTML**: Templates and structure (`frontend/src/html/`)
- **CSS**: Stylesheets (`frontend/src/css/`)
- **JavaScript**: Application logic (`frontend/src/js/`)
- **Assets**: Images and other static files (`frontend/src/assets/`)

**Note**: For Spring Boot to serve these files, they must also exist in `src/main/resources/static/` (for CSS/JS) and `src/main/resources/templates/` (for HTML).

### Backend Module (`backend/`)

The backend module contains all server-side code:
- **Java Source**: All `.java` files organized by package (`backend/src/main/java/com/dsa/library/`)
- **Configuration**: Application properties (`backend/src/main/resources/`)

**Note**: For Maven to compile these files, they must also exist in `src/main/java/`.

## Current vs. Future Structure

### Current Setup (Monolithic Spring Boot)

Currently, the application runs as a single Spring Boot application:
- Frontend files are served from `src/main/resources/static/` and `src/main/resources/templates/`
- Backend files are compiled from `src/main/java/`
- The `frontend/` and `backend/` directories are mirrors for organization and future separation

### Future Separation

When ready to separate into independent repositories:

1. **Frontend Repository**:
   - Copy contents of `frontend/` to a new repository
   - Set up a build system (e.g., Webpack, Vite)
   - Configure API endpoints to point to backend service
   - Deploy as a static site or SPA

2. **Backend Repository**:
   - Copy contents of `backend/` to a new repository
   - Keep Spring Boot structure
   - Add CORS configuration for frontend
   - Deploy as a REST API service

## File Synchronization

Currently, files exist in both locations:
- **Source of Truth**: `src/main/` (used by Spring Boot/Maven)
- **Module Structure**: `frontend/` and `backend/` (for organization)

When making changes:
1. Update files in `src/main/` (required for application to work)
2. Sync changes to `frontend/` or `backend/` modules (for consistency)

**Future Enhancement**: Consider a build script to automatically sync files between locations.

## Code Block Indentation Fix

The code block indentation issue has been fixed by:
1. Adding `white-space: pre` CSS property to `.answer-code-block`
2. Creating `escapeHtmlPreserveWhitespace()` function that preserves newlines and whitespace
3. Using this function specifically for code blocks while using regular `escapeHtml()` for other content

This ensures code formatting is preserved when displaying code in the article view.
