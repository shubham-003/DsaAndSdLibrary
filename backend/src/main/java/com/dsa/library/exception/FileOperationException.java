package com.dsa.library.exception;

/**
 * Custom exception for file operations
 * Follows Exception Handling best practices
 * Provides specific error context
 */
public class FileOperationException extends RuntimeException {
    
    public FileOperationException(String message) {
        super(message);
    }
    
    public FileOperationException(String message, Throwable cause) {
        super(message, cause);
    }
}
