package com.dsa.library.model;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

public class QuestionFile {
    private String name;
    private String branch;
    private String topic; // Dynamic topic name
    private String category; // Legacy field for backward compatibility (maps to topic)
    
    // Question information
    private List<QuestionLink> questionLinks; // List of question links with descriptions
    private String questionText; // Space to write the question
    
    // Solution information
    private List<SolutionLink> solutionLinks; // List of solution links with descriptions
    private String solutionText; // Space to write your own answer
    
    // Multiple answers
    private List<Answer> answers; // Each answer has code and explanation
    
    // Attachments
    private List<Attachment> attachments; // Images, external links, files
    
    // Tags
    private List<String> tags; // Custom tags for categorization
    
    // Legacy fields for backward compatibility
    private String content;
    private String questionLink; // Single question link (legacy)
    private String solutionLink; // Single solution link (legacy)
    private String notes; // Legacy notes field
    
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public QuestionFile() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        this.questionLinks = new ArrayList<>();
        this.solutionLinks = new ArrayList<>();
        this.answers = new ArrayList<>();
        this.attachments = new ArrayList<>();
        this.tags = new ArrayList<>();
    }

    public QuestionFile(String name, String branch, String topic) {
        this();
        this.name = name;
        this.branch = branch;
        this.topic = topic;
    }

    // Getters and Setters
    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getBranch() {
        return branch;
    }

    public void setBranch(String branch) {
        this.branch = branch;
    }

    public String getTopic() {
        // Backward compatibility: if topic is null but category exists, use category
        if (topic == null && category != null) {
            return category;
        }
        return topic;
    }

    public void setTopic(String topic) {
        this.topic = topic;
        // Also set category for backward compatibility
        if (topic != null) {
            this.category = topic;
        }
    }

    public String getCategory() {
        // Backward compatibility
        return category != null ? category : topic;
    }

    public void setCategory(String category) {
        this.category = category;
        // Also set topic if it's null
        if (topic == null && category != null) {
            this.topic = category;
        }
    }

    // New fields
    public List<QuestionLink> getQuestionLinks() {
        return questionLinks;
    }

    public void setQuestionLinks(List<QuestionLink> questionLinks) {
        this.questionLinks = questionLinks != null ? questionLinks : new ArrayList<>();
    }

    public String getQuestionText() {
        return questionText;
    }

    public void setQuestionText(String questionText) {
        this.questionText = questionText;
    }

    public List<SolutionLink> getSolutionLinks() {
        return solutionLinks;
    }

    public void setSolutionLinks(List<SolutionLink> solutionLinks) {
        this.solutionLinks = solutionLinks != null ? solutionLinks : new ArrayList<>();
    }

    public String getSolutionText() {
        return solutionText;
    }

    public void setSolutionText(String solutionText) {
        this.solutionText = solutionText;
    }

    public List<Answer> getAnswers() {
        return answers;
    }

    public void setAnswers(List<Answer> answers) {
        this.answers = answers != null ? answers : new ArrayList<>();
    }

    public List<Attachment> getAttachments() {
        return attachments;
    }

    public void setAttachments(List<Attachment> attachments) {
        this.attachments = attachments != null ? attachments : new ArrayList<>();
    }

    public List<String> getTags() {
        return tags;
    }

    public void setTags(List<String> tags) {
        this.tags = tags != null ? tags : new ArrayList<>();
    }

    // Legacy fields
    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
        this.updatedAt = LocalDateTime.now();
    }

    public String getQuestionLink() {
        return questionLink;
    }

    public void setQuestionLink(String questionLink) {
        this.questionLink = questionLink;
        this.updatedAt = LocalDateTime.now();
    }

    public String getSolutionLink() {
        return solutionLink;
    }

    public void setSolutionLink(String solutionLink) {
        this.solutionLink = solutionLink;
        this.updatedAt = LocalDateTime.now();
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
        this.updatedAt = LocalDateTime.now();
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
