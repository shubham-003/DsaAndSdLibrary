package com.dsa.library.controller;

import com.dsa.library.model.QuestionFile;
import com.dsa.library.service.FileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class QuestionController {

    @Autowired
    private FileService fileService;

    @GetMapping("/branches/{category}")
    public ResponseEntity<List<String>> getBranches(@PathVariable String category) {
        try {
            List<String> branches = fileService.getBranches(category);
            return ResponseEntity.ok(branches);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PostMapping("/branches/{category}/{branchName}")
    public ResponseEntity<Map<String, String>> createBranch(
            @PathVariable String category,
            @PathVariable String branchName) {
        try {
            fileService.createBranch(category, branchName);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Branch created successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @DeleteMapping("/branches/{category}/{branchName}")
    public ResponseEntity<Map<String, String>> deleteBranch(
            @PathVariable String category,
            @PathVariable String branchName) {
        try {
            fileService.deleteBranch(category, branchName);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Branch deleted successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/files/{category}/{branch}")
    public ResponseEntity<List<String>> getFiles(
            @PathVariable String category,
            @PathVariable String branch) {
        try {
            List<String> files = fileService.getFiles(category, branch);
            return ResponseEntity.ok(files);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/files/{category}/{branch}/{fileName}")
    public ResponseEntity<QuestionFile> getFile(
            @PathVariable String category,
            @PathVariable String branch,
            @PathVariable String fileName) {
        try {
            QuestionFile file = fileService.getFile(category, branch, fileName);
            if (file == null) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.ok(file);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PostMapping("/files")
    public ResponseEntity<Map<String, String>> saveFile(@RequestBody QuestionFile questionFile) {
        try {
            fileService.saveFile(questionFile);
            Map<String, String> response = new HashMap<>();
            response.put("message", "File saved successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PutMapping("/files")
    public ResponseEntity<Map<String, String>> updateFile(@RequestBody QuestionFile questionFile) {
        try {
            fileService.saveFile(questionFile);
            Map<String, String> response = new HashMap<>();
            response.put("message", "File updated successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @DeleteMapping("/files/{category}/{branch}/{fileName}")
    public ResponseEntity<Map<String, String>> deleteFile(
            @PathVariable String category,
            @PathVariable String branch,
            @PathVariable String fileName) {
        try {
            fileService.deleteFile(category, branch, fileName);
            Map<String, String> response = new HashMap<>();
            response.put("message", "File deleted successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}
