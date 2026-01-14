package com.dsa.library.model;

public class Attachment {
    private String type; // "image", "link", "file"
    private String url;
    private String name;
    private String description;

    public Attachment() {
    }

    public Attachment(String type, String url, String name) {
        this.type = type;
        this.url = url;
        this.name = name;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getUrl() {
        return url;
    }

    public void setUrl(String url) {
        this.url = url;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
