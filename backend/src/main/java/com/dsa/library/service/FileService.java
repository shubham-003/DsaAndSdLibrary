package com.dsa.library.service;

import com.dsa.library.model.QuestionFile;
import com.dsa.library.repository.FileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Service Layer: Business logic and orchestration
 * Follows Service Layer Pattern and Dependency Inversion Principle (SOLID)
 * Delegates data access to Repository layer
 * Single Responsibility: Business logic for file operations
 */
@Service
public class FileService {
    
    private final FileRepository fileRepository;

    @Autowired
    public FileService(FileRepository fileRepository) {
        this.fileRepository = fileRepository;
    }

    // Topic management
    public List<String> getTopics() {
        return fileRepository.findAllTopics();
    }

    public void createTopic(String topicName) {
        fileRepository.createTopic(topicName);
    }

    public void deleteTopic(String topicName) {
        fileRepository.deleteTopic(topicName);
    }

    // Branch management
    public List<String> getBranches(String topic) {
        return fileRepository.findBranchesByTopic(topic);
    }

    public void createBranch(String topic, String branchName) {
        fileRepository.createBranch(topic, branchName);
    }

    public void deleteBranch(String topic, String branchName) {
        fileRepository.deleteBranch(topic, branchName);
    }

    // File management
    public List<String> getFiles(String topic, String branch) {
        return fileRepository.findFilesByTopicAndBranch(topic, branch);
    }

    public QuestionFile getFile(String topic, String branch, String fileName) {
        return fileRepository.findFile(topic, branch, fileName);
    }

    public void saveFile(QuestionFile questionFile) {
        // Business logic: Validate before saving
        if (questionFile.getName() == null || questionFile.getName().trim().isEmpty()) {
            throw new IllegalArgumentException("File name cannot be empty");
        }
        if (questionFile.getBranch() == null || questionFile.getBranch().trim().isEmpty()) {
            throw new IllegalArgumentException("Branch cannot be empty");
        }
        if (questionFile.getTopic() == null || questionFile.getTopic().trim().isEmpty()) {
            throw new IllegalArgumentException("Topic cannot be empty");
        }
        
        fileRepository.saveFile(questionFile);
    }

    public void deleteFile(String topic, String branch, String fileName) {
        fileRepository.deleteFile(topic, branch, fileName);
    }

    // Tag management
    public List<String> getAllTags() {
        return fileRepository.findAllTags();
    }
}
