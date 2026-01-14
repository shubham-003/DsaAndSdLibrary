# Knowledge Library

> 📖 **For detailed development history, rationale, and technical decisions, see [DEVELOPMENT_LOG.md](./DEVELOPMENT_LOG.md)**  
> 🏗️ **For system design, architecture patterns, and SOLID principles, see [SYSTEM_DESIGN_LOG.md](./SYSTEM_DESIGN_LOG.md)**

A personal web application to manage and track your study materials, questions, notes, and solutions across any topics you choose.

## Features

- 📁 **Dynamic Topics**: Create unlimited topics (e.g., DSA, System Design, Machine Learning, etc.)
- 🌿 **Branch Management**: Organize content within topics using branches (e.g., "arrays", "trees", "dynamic-programming")
- 📝 **Question Files**: Create files for each question with:
  - Question links (LeetCode, HackerRank, etc.)
  - Solution links (GitHub, personal notes, etc.)
  - Personal notes and approaches
  - Additional content and code snippets
- 🎨 **Thumbnail Navigation**: Beautiful card-based interface for easy browsing
- 🔍 **Hierarchical Structure**: Navigate through Topics → Branches → Files
- 💾 **Local Storage**: All data is stored locally in JSON files
- 🎯 **Modern UI**: Clean and intuitive web interface with smooth navigation

## Prerequisites

- Java 17 or higher
- Maven 3.6 or higher
- Git (for version control)

## Setup Instructions

### 1. Navigate to the Project Directory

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

The application will start on `http://localhost:8080`

## Usage Guide

### Accessing the Application

1. Open your web browser
2. Navigate to `http://localhost:8080`
3. You'll see the **Topics** page with a "Create New Topic" card

### Creating a Topic

1. Click the "+ Create New Topic" card
2. Enter a topic name (e.g., "DSA", "System Design", "Machine Learning")
3. Click "Create"
4. The new topic will appear as a card on the topics page

### Creating a Branch

1. Click on a topic card to view its branches
2. Click the "+ Create New Branch" card
3. Enter a branch name (e.g., "arrays", "trees", "dynamic-programming")
4. Click "Create"

### Creating a Question File

1. Navigate to: Topics → Select Topic → Select Branch
2. Click the "+ Create New File" card
3. Fill in the form:
   - **File Name**: Name of the question (e.g., "maxSum array", "Two Sum")
   - **Question Link**: URL to the question (e.g., LeetCode link)
   - **Solution Link**: URL to your solution or notes
   - **Notes**: Your approach, time complexity, space complexity, key insights
   - **Content**: Additional details, code snippets, etc.
4. Click "Save"

### Navigation

- **Breadcrumb Navigation**: Use the breadcrumb at the top to quickly navigate back to Topics or Branches
- **Card Click**: Click on any card to navigate deeper into the hierarchy
- **Delete**: Click the "Delete" button on any card to remove it (with confirmation)

### Editing Files

1. Navigate to the file you want to edit
2. Click on the file card or click "Edit"
3. Modify the information
4. Click "Save"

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
│   └── [topic-name]/
│       └── [branch-name]/
│           └── [file-name].json
├── pom.xml
└── README.md
```

## Data Storage

All files are stored as JSON files in the `data/` directory:
- `data/[topic]/[branch]/[filename].json` - Question files

The `data/` directory is excluded from Git by default (see `.gitignore`). If you want to version control your questions, you can remove `data/` from `.gitignore`.

## API Endpoints

### Topics
- `GET /api/topics` - Get all topics
- `POST /api/topics/{topicName}` - Create a new topic
- `DELETE /api/topics/{topicName}` - Delete a topic

### Branches
- `GET /api/branches/{topic}` - Get all branches for a topic
- `POST /api/branches/{topic}/{branchName}` - Create a new branch
- `DELETE /api/branches/{topic}/{branchName}` - Delete a branch

### Files
- `GET /api/files/{topic}/{branch}` - Get all files in a branch
- `GET /api/files/{topic}/{branch}/{fileName}` - Get a specific file
- `POST /api/files` - Create a new file
- `PUT /api/files` - Update an existing file
- `DELETE /api/files/{topic}/{branch}/{fileName}` - Delete a file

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

## Migration from Old Version

If you have existing data from the old version (with hardcoded "dsa" and "sd" categories):
- Your existing `data/dsa/` and `data/sd/` folders will automatically appear as topics
- No migration needed - the structure is compatible!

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
- Search functionality across all topics
- Tags and categories
- Export to PDF/Markdown
- Code syntax highlighting
- Dark mode
- Statistics and progress tracking
- Import/Export functionality

## License

This is a personal project. Feel free to modify and use as needed.

## Contributing

This is a personal library project. Feel free to fork and customize for your own needs!

---

Happy learning! 🚀
