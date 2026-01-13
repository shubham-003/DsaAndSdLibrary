# DSA & SD Library

A personal web application to manage and track your Data Structures & Algorithms (DSA) and System Design (SD) questions, notes, and solutions.

## Features

- 📁 **Branch Management**: Create and manage branches for organizing questions (e.g., "dsa", "arrays", "dynamic-programming")
- 📝 **Question Files**: Create files for each question with:
  - Question links (LeetCode, HackerRank, etc.)
  - Solution links (GitHub, personal notes, etc.)
  - Personal notes and approaches
  - Additional content and code snippets
- 🔍 **Easy Navigation**: Browse questions by category (DSA or SD) and branch
- 💾 **Local Storage**: All data is stored locally in JSON files
- 🎨 **Modern UI**: Clean and intuitive web interface

## Prerequisites

- Java 17 or higher
- Maven 3.6 or higher
- Git (for version control)

## Setup Instructions

### 1. Clone or Navigate to the Repository

If you haven't already, navigate to the project directory:

```bash
cd DsaAndSdLibrary
```

### 2. Connect to Git (if not already connected)

If you want to connect this repository to a remote Git repository:

```bash
# Add your remote repository
git remote add origin <your-repository-url>

# Or if you want to create a new repository on GitHub/GitLab first:
# 1. Create a new repository on your Git hosting service
# 2. Then run: git remote add origin <your-repository-url>
```

### 3. Build the Project

```bash
mvn clean install
```

### 4. Run the Application

```bash
mvn spring-boot:run
```

Or if you prefer to run the JAR file:

```bash
mvn package
java -jar target/dsa-sd-library-1.0.0.jar
```

The application will start on `http://localhost:8080`

## Usage Guide

### Accessing the Application

1. Open your web browser
2. Navigate to `http://localhost:8080`
3. You'll see two sections: **Data Structures & Algorithms** and **System Design**

### Creating a Branch

1. In the category section (DSA or SD), enter a branch name in the input field
2. Click "Create Branch"
3. Examples of branch names:
   - `arrays`
   - `dynamic-programming`
   - `trees`
   - `distributed-systems`
   - `database-design`

### Creating a Question File

1. Select a branch from the dropdown
2. Click "+ New Question File"
3. Fill in the form:
   - **File Name**: Name of the question (e.g., "maxSum array", "Two Sum")
   - **Question Link**: URL to the question (e.g., LeetCode link)
   - **Solution Link**: URL to your solution or notes
   - **Notes**: Your approach, time complexity, space complexity, key insights
   - **Content**: Additional details, code snippets, etc.
4. Click "Save"

### Editing a Question File

1. Select the branch containing the file
2. Click on the file name or click "Edit"
3. Modify the information
4. Click "Save"

### Deleting a File or Branch

- **Delete File**: Click "Delete" next to the file name
- **Delete Branch**: Select the branch and click "Delete Current Branch"

⚠️ **Warning**: Deleting a branch will delete all files in that branch!

## Project Structure

```
DsaAndSdLibrary/
├── src/
│   └── main/
│       ├── java/
│       │   └── com/dsa/library/
│       │       ├── DsaSdLibraryApplication.java
│       │       ├── controller/
│       │       │   ├── QuestionController.java
│       │       │   └── WebController.java
│       │       ├── model/
│       │       │   └── QuestionFile.java
│       │       └── service/
│       │           └── FileService.java
│       └── resources/
│           ├── templates/
│           │   └── index.html
│           └── application.properties
├── data/                    # Created automatically (stores your files)
│   ├── dsa/
│   │   └── [branch-name]/
│   │       └── [file-name].json
│   └── sd/
│       └── [branch-name]/
│           └── [file-name].json
├── pom.xml
└── README.md
```

## Data Storage

All question files are stored as JSON files in the `data/` directory:
- `data/dsa/[branch]/[filename].json` - DSA questions
- `data/sd/[branch]/[filename].json` - System Design questions

The `data/` directory is excluded from Git by default (see `.gitignore`). If you want to version control your questions, you can remove `data/` from `.gitignore`.

## API Endpoints

The application provides REST API endpoints:

- `GET /api/branches/{category}` - Get all branches for a category
- `POST /api/branches/{category}/{branchName}` - Create a new branch
- `DELETE /api/branches/{category}/{branchName}` - Delete a branch
- `GET /api/files/{category}/{branch}` - Get all files in a branch
- `GET /api/files/{category}/{branch}/{fileName}` - Get a specific file
- `POST /api/files` - Create a new file
- `PUT /api/files` - Update an existing file
- `DELETE /api/files/{category}/{branch}/{fileName}` - Delete a file

## Customization

### Changing the Port

Edit `src/main/resources/application.properties`:

```properties
server.port=8080
```

### Changing the Data Directory

Modify `BASE_DIR` in `FileService.java`:

```java
private static final String BASE_DIR = "data";
```

## Troubleshooting

### Port Already in Use

If port 8080 is already in use, change it in `application.properties`:

```properties
server.port=8081
```

### Java Version Issues

Make sure you have Java 17 or higher:

```bash
java -version
```

### Maven Issues

If Maven is not installed, download it from [maven.apache.org](https://maven.apache.org/download.cgi) or use your IDE's built-in Maven.

## Future Enhancements

Potential features you might want to add:
- Search functionality
- Tags and categories
- Export to PDF/Markdown
- Code syntax highlighting
- Dark mode
- Statistics and progress tracking

## License

This is a personal project. Feel free to modify and use as needed.

## Contributing

This is a personal library project. Feel free to fork and customize for your own needs!

---

Happy coding! 🚀
