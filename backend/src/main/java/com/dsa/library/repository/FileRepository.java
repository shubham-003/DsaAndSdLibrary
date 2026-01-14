package com.dsa.library.repository;

import com.dsa.library.model.QuestionFile;

import java.util.List;

/**
 * Repository Pattern: Abstracts data access layer
 * Follows Interface Segregation Principle (SOLID)
 */
public interface FileRepository {
    // Topic operations
    List<String> findAllTopics();
    void createTopic(String topicName);
    void deleteTopic(String topicName);
    
    // Branch operations
    List<String> findBranchesByTopic(String topic);
    void createBranch(String topic, String branchName);
    void deleteBranch(String topic, String branchName);
    
    // File operations
    List<String> findFilesByTopicAndBranch(String topic, String branch);
    QuestionFile findFile(String topic, String branch, String fileName);
    void saveFile(QuestionFile questionFile);
    void deleteFile(String topic, String branch, String fileName);
    
    // Tag operations
    List<String> findAllTags();
}
