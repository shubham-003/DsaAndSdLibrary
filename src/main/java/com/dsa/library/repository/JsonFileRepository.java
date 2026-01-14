package com.dsa.library.repository;

import com.dsa.library.model.QuestionFile;
import com.dsa.library.util.ObjectMapperFactory;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Stream;

/**
 * Concrete implementation of FileRepository using JSON file storage
 * Implements Repository Pattern for data persistence
 * Single Responsibility: Handles all file system operations
 */
public class JsonFileRepository implements FileRepository {
    private static final String BASE_DIR = "data";
    private final ObjectMapper objectMapper;
    private final FileNameSanitizer fileNameSanitizer;

    public JsonFileRepository() {
        this.objectMapper = ObjectMapperFactory.create();
        this.fileNameSanitizer = new FileNameSanitizer();
        initializeDirectories();
    }

    private void initializeDirectories() {
        try {
            Files.createDirectories(Paths.get(BASE_DIR));
        } catch (IOException e) {
            throw new RuntimeException("Failed to initialize directories", e);
        }
    }

    @Override
    public List<String> findAllTopics() {
        List<String> topics = new ArrayList<>();
        Path basePath = Paths.get(BASE_DIR);
        
        if (Files.exists(basePath)) {
            try (Stream<Path> paths = Files.list(basePath)) {
                paths.filter(Files::isDirectory)
                     .forEach(path -> topics.add(path.getFileName().toString()));
            } catch (IOException e) {
                throw new RuntimeException("Failed to list topics", e);
            }
        }
        return topics;
    }

    @Override
    public void createTopic(String topicName) {
        Path topicPath = Paths.get(BASE_DIR, fileNameSanitizer.sanitize(topicName));
        try {
            Files.createDirectories(topicPath);
        } catch (IOException e) {
            throw new RuntimeException("Failed to create topic", e);
        }
    }

    @Override
    public void deleteTopic(String topicName) {
        Path topicPath = Paths.get(BASE_DIR, topicName);
        try {
            if (Files.exists(topicPath)) {
                deleteDirectoryRecursively(topicPath);
            }
        } catch (IOException e) {
            throw new RuntimeException("Failed to delete topic", e);
        }
    }

    @Override
    public List<String> findBranchesByTopic(String topic) {
        List<String> branches = new ArrayList<>();
        Path topicPath = Paths.get(BASE_DIR, topic);
        
        if (Files.exists(topicPath)) {
            try (Stream<Path> paths = Files.list(topicPath)) {
                paths.filter(Files::isDirectory)
                     .forEach(path -> branches.add(path.getFileName().toString()));
            } catch (IOException e) {
                throw new RuntimeException("Failed to list branches", e);
            }
        }
        return branches;
    }

    @Override
    public void createBranch(String topic, String branchName) {
        Path branchPath = Paths.get(BASE_DIR, topic, fileNameSanitizer.sanitize(branchName));
        try {
            Files.createDirectories(branchPath);
        } catch (IOException e) {
            throw new RuntimeException("Failed to create branch", e);
        }
    }

    @Override
    public void deleteBranch(String topic, String branchName) {
        Path branchPath = Paths.get(BASE_DIR, topic, branchName);
        try {
            if (Files.exists(branchPath)) {
                deleteDirectoryRecursively(branchPath);
            }
        } catch (IOException e) {
            throw new RuntimeException("Failed to delete branch", e);
        }
    }

    @Override
    public List<String> findFilesByTopicAndBranch(String topic, String branch) {
        List<String> files = new ArrayList<>();
        Path branchPath = Paths.get(BASE_DIR, topic, branch);
        
        if (Files.exists(branchPath)) {
            try (Stream<Path> paths = Files.list(branchPath)) {
                paths.filter(Files::isRegularFile)
                     .filter(path -> path.toString().endsWith(".json"))
                     .forEach(path -> {
                         String fileName = path.getFileName().toString();
                         files.add(fileName.substring(0, fileName.length() - 5)); // Remove .json
                     });
            } catch (IOException e) {
                throw new RuntimeException("Failed to list files", e);
            }
        }
        return files;
    }

    @Override
    public QuestionFile findFile(String topic, String branch, String fileName) {
        Path filePath = Paths.get(BASE_DIR, topic, branch, fileName + ".json");
        
        if (!Files.exists(filePath)) {
            return null;
        }

        try {
            String content = Files.readString(filePath);
            QuestionFile file = objectMapper.readValue(content, QuestionFile.class);
            
            // Backward compatibility: if topic is null but category exists, set topic from category
            if (file.getTopic() == null && file.getCategory() != null) {
                file.setTopic(file.getCategory());
            }
            // Ensure topic is set from path if still null
            if (file.getTopic() == null) {
                file.setTopic(topic);
            }
            
            return file;
        } catch (IOException e) {
            throw new RuntimeException("Failed to read file", e);
        }
    }

    @Override
    public void saveFile(QuestionFile questionFile) {
        try {
            // Sanitize file name to remove invalid characters for Windows
            String sanitizedName = fileNameSanitizer.sanitize(questionFile.getName());
            if (sanitizedName == null || sanitizedName.trim().isEmpty()) {
                throw new IllegalArgumentException("File name cannot be empty");
            }
            
            Path branchPath = Paths.get(BASE_DIR, questionFile.getTopic(), questionFile.getBranch());
            Files.createDirectories(branchPath);
            
            Path filePath = branchPath.resolve(sanitizedName + ".json");
            
            // Preserve existing createdAt if file exists
            if (Files.exists(filePath)) {
                try {
                    String existingContent = Files.readString(filePath);
                    QuestionFile existing = objectMapper.readValue(existingContent, QuestionFile.class);
                    if (existing.getCreatedAt() != null) {
                        questionFile.setCreatedAt(existing.getCreatedAt());
                    }
                } catch (Exception e) {
                    // If we can't read existing file, just set new timestamp
                    if (questionFile.getCreatedAt() == null) {
                        questionFile.setCreatedAt(LocalDateTime.now());
                    }
                }
            } else {
                questionFile.setCreatedAt(LocalDateTime.now());
            }
            questionFile.setUpdatedAt(LocalDateTime.now());
            
            // Ensure both topic and category are set for backward compatibility
            if (questionFile.getTopic() != null && questionFile.getCategory() == null) {
                questionFile.setCategory(questionFile.getTopic());
            }
            
            String json = objectMapper.writerWithDefaultPrettyPrinter()
                                      .writeValueAsString(questionFile);
            Files.writeString(filePath, json, java.nio.file.StandardOpenOption.CREATE, 
                             java.nio.file.StandardOpenOption.TRUNCATE_EXISTING, 
                             java.nio.file.StandardOpenOption.WRITE);
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException("Failed to save file: " + e.getMessage(), e);
        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("Failed to save file: " + e.getMessage(), e);
        }
    }

    @Override
    public void deleteFile(String topic, String branch, String fileName) {
        Path filePath = Paths.get(BASE_DIR, topic, branch, fileName + ".json");
        
        try {
            if (Files.exists(filePath)) {
                Files.delete(filePath);
            }
        } catch (IOException e) {
            throw new RuntimeException("Failed to delete file", e);
        }
    }

    @Override
    public List<String> findAllTags() {
        List<String> allTags = new ArrayList<>();
        Path basePath = Paths.get(BASE_DIR);
        
        if (!Files.exists(basePath)) {
            return allTags;
        }

        try {
            Files.walk(basePath)
                 .filter(Files::isRegularFile)
                 .filter(path -> path.toString().endsWith(".json"))
                 .forEach(path -> {
                     try {
                         String content = Files.readString(path);
                         QuestionFile file = objectMapper.readValue(content, QuestionFile.class);
                         if (file.getTags() != null) {
                             allTags.addAll(file.getTags());
                         }
                     } catch (Exception e) {
                         // Skip files that can't be read
                     }
                 });
        } catch (IOException e) {
            throw new RuntimeException("Failed to get tags", e);
        }

        // Remove duplicates and sort
        return allTags.stream()
                     .distinct()
                     .sorted()
                     .toList();
    }

    private void deleteDirectoryRecursively(Path path) throws IOException {
        if (Files.exists(path)) {
            Files.walk(path)
                 .sorted((a, b) -> b.compareTo(a))
                 .forEach(p -> {
                     try {
                         Files.delete(p);
                     } catch (IOException e) {
                         throw new RuntimeException("Failed to delete path: " + p, e);
                     }
                 });
        }
    }

    /**
     * Helper class for file name sanitization
     * Single Responsibility: Sanitize file/directory names
     */
    private static class FileNameSanitizer {
        public String sanitize(String name) {
            if (name == null) {
                return null;
            }
            // Remove invalid characters for Windows file/directory names
            return name.replaceAll("[<>:\"/\\|?*]", "_").trim();
        }
    }
}
