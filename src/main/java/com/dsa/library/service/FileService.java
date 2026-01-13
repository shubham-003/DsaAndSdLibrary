package com.dsa.library.service;

import com.dsa.library.model.QuestionFile;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Stream;

@Service
public class FileService {
    private static final String BASE_DIR = "data";
    private final ObjectMapper objectMapper = new ObjectMapper();

    public FileService() {
        initializeDirectories();
    }

    private void initializeDirectories() {
        try {
            Files.createDirectories(Paths.get(BASE_DIR, "dsa"));
            Files.createDirectories(Paths.get(BASE_DIR, "sd"));
        } catch (IOException e) {
            throw new RuntimeException("Failed to initialize directories", e);
        }
    }

    public List<String> getBranches(String category) {
        List<String> branches = new ArrayList<>();
        Path categoryPath = Paths.get(BASE_DIR, category);
        
        if (Files.exists(categoryPath)) {
            try (Stream<Path> paths = Files.list(categoryPath)) {
                paths.filter(Files::isDirectory)
                     .forEach(path -> branches.add(path.getFileName().toString()));
            } catch (IOException e) {
                throw new RuntimeException("Failed to list branches", e);
            }
        }
        return branches;
    }

    public List<String> getFiles(String category, String branch) {
        List<String> files = new ArrayList<>();
        Path branchPath = Paths.get(BASE_DIR, category, branch);
        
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

    public QuestionFile getFile(String category, String branch, String fileName) {
        Path filePath = Paths.get(BASE_DIR, category, branch, fileName + ".json");
        
        if (!Files.exists(filePath)) {
            return null;
        }

        try {
            String content = Files.readString(filePath);
            return objectMapper.readValue(content, QuestionFile.class);
        } catch (IOException e) {
            throw new RuntimeException("Failed to read file", e);
        }
    }

    public void saveFile(QuestionFile questionFile) {
        try {
            Path branchPath = Paths.get(BASE_DIR, questionFile.getCategory(), questionFile.getBranch());
            Files.createDirectories(branchPath);
            
            Path filePath = branchPath.resolve(questionFile.getName() + ".json");
            
            if (!Files.exists(filePath)) {
                questionFile.setCreatedAt(LocalDateTime.now());
            }
            questionFile.setUpdatedAt(LocalDateTime.now());
            
            String json = objectMapper.writerWithDefaultPrettyPrinter()
                                      .writeValueAsString(questionFile);
            Files.writeString(filePath, json);
        } catch (IOException e) {
            throw new RuntimeException("Failed to save file", e);
        }
    }

    public void deleteFile(String category, String branch, String fileName) {
        Path filePath = Paths.get(BASE_DIR, category, branch, fileName + ".json");
        
        try {
            if (Files.exists(filePath)) {
                Files.delete(filePath);
            }
        } catch (IOException e) {
            throw new RuntimeException("Failed to delete file", e);
        }
    }

    public void createBranch(String category, String branchName) {
        Path branchPath = Paths.get(BASE_DIR, category, branchName);
        try {
            Files.createDirectories(branchPath);
        } catch (IOException e) {
            throw new RuntimeException("Failed to create branch", e);
        }
    }

    public void deleteBranch(String category, String branchName) {
        Path branchPath = Paths.get(BASE_DIR, category, branchName);
        try {
            if (Files.exists(branchPath)) {
                Files.walk(branchPath)
                     .sorted((a, b) -> b.compareTo(a))
                     .forEach(path -> {
                         try {
                             Files.delete(path);
                         } catch (IOException e) {
                             throw new RuntimeException("Failed to delete branch", e);
                         }
                     });
            }
        } catch (IOException e) {
            throw new RuntimeException("Failed to delete branch", e);
        }
    }
}
