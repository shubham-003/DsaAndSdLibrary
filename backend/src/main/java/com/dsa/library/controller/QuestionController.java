package com.dsa.library.controller;

import com.dsa.library.exception.ResourceNotFoundException;
import com.dsa.library.model.QuestionFile;
import com.dsa.library.service.FileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * REST Controller for Question File operations
 * Follows RESTful API design principles
 * Uses Service Layer for business logic (Separation of Concerns)
 * Delegates exception handling to GlobalExceptionHandler
 */
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class QuestionController {

    private final FileService fileService;

    @Autowired
    public QuestionController(FileService fileService) {
        this.fileService = fileService;
    }

    // Topic endpoints
    @GetMapping("/topics")
    public ResponseEntity<List<String>> getTopics() {
        List<String> topics = fileService.getTopics();
        return ResponseEntity.ok(topics);
    }

    @PostMapping("/topics/{topicName}")
    public ResponseEntity<Map<String, String>> createTopic(@PathVariable String topicName) {
        fileService.createTopic(topicName);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Topic created successfully");
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/topics/{topicName}")
    public ResponseEntity<Map<String, String>> deleteTopic(@PathVariable String topicName) {
        fileService.deleteTopic(topicName);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Topic deleted successfully");
        return ResponseEntity.ok(response);
    }

    // Branch endpoints
    @GetMapping("/branches/{topic}")
    public ResponseEntity<List<String>> getBranches(@PathVariable String topic) {
        List<String> branches = fileService.getBranches(topic);
        return ResponseEntity.ok(branches);
    }

    @PostMapping("/branches/{topic}/{branchName}")
    public ResponseEntity<Map<String, String>> createBranch(
            @PathVariable String topic,
            @PathVariable String branchName) {
        fileService.createBranch(topic, branchName);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Branch created successfully");
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/branches/{topic}/{branchName}")
    public ResponseEntity<Map<String, String>> deleteBranch(
            @PathVariable String topic,
            @PathVariable String branchName) {
        fileService.deleteBranch(topic, branchName);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Branch deleted successfully");
        return ResponseEntity.ok(response);
    }

    // File endpoints
    @GetMapping("/files/{topic}/{branch}")
    public ResponseEntity<List<String>> getFiles(
            @PathVariable String topic,
            @PathVariable String branch) {
        List<String> files = fileService.getFiles(topic, branch);
        return ResponseEntity.ok(files);
    }

    @GetMapping("/files/{topic}/{branch}/{fileName}")
    public ResponseEntity<QuestionFile> getFile(
            @PathVariable String topic,
            @PathVariable String branch,
            @PathVariable String fileName) {
        QuestionFile file = fileService.getFile(topic, branch, fileName);
        if (file == null) {
            throw new ResourceNotFoundException("File not found: " + fileName);
        }
        return ResponseEntity.ok(file);
    }

    @PostMapping("/files")
    public ResponseEntity<Map<String, String>> saveFile(@RequestBody QuestionFile questionFile) {
        fileService.saveFile(questionFile);
        Map<String, String> response = new HashMap<>();
        response.put("message", "File saved successfully");
        return ResponseEntity.ok(response);
    }

    @PutMapping("/files")
    public ResponseEntity<Map<String, String>> updateFile(@RequestBody QuestionFile questionFile) {
        fileService.saveFile(questionFile);
        Map<String, String> response = new HashMap<>();
        response.put("message", "File updated successfully");
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/files/{topic}/{branch}/{fileName}")
    public ResponseEntity<Map<String, String>> deleteFile(
            @PathVariable String topic,
            @PathVariable String branch,
            @PathVariable String fileName) {
        fileService.deleteFile(topic, branch, fileName);
        Map<String, String> response = new HashMap<>();
        response.put("message", "File deleted successfully");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/tags")
    public ResponseEntity<List<String>> getAllTags() {
        List<String> tags = fileService.getAllTags();
        return ResponseEntity.ok(tags);
    }
}
