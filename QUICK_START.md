# Quick Start Guide

## Prerequisites Check

Before running, make sure you have:
- ✅ Java 17+ installed (`java -version`)
- ✅ Maven installed (`mvn -version`)

## Step-by-Step Setup

### 1. Navigate to Project Directory
```bash
cd DsaAndSdLibrary
```

### 2. Build the Project
```bash
mvn clean install
```

### 3. Run the Application
```bash
mvn spring-boot:run
```

### 4. Access the Application
Open your browser and go to: **http://localhost:8080**

## First Time Usage

1. **Create a Branch**:
   - In the DSA section, type a branch name (e.g., "arrays")
   - Click "Create Branch"

2. **Create Your First Question File**:
   - Select the branch you just created
   - Click "+ New Question File"
   - Fill in:
     - File Name: "maxSum array" (or any question name)
     - Question Link: Paste LeetCode/problem link
     - Solution Link: Your solution link
     - Notes: Your approach and notes
   - Click "Save"

3. **View/Edit Later**:
   - Select the branch
   - Click on any file to edit it

## Connecting to Remote Git Repository

If you want to push to GitHub/GitLab:

```bash
# Add remote (replace with your repository URL)
git remote add origin https://github.com/yourusername/DsaAndSdLibrary.git

# Push to remote
git branch -M main
git push -u origin main
```

## Troubleshooting

**Port 8080 already in use?**
- Edit `src/main/resources/application.properties`
- Change `server.port=8080` to `server.port=8081`

**Maven build fails?**
- Make sure Java 17+ is installed
- Check internet connection (Maven needs to download dependencies)

**Application won't start?**
- Check if port is available
- Verify Java version: `java -version` should show 17 or higher
