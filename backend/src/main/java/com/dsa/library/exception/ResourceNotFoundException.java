package com.dsa.library.exception;

/**
 * Exception for resource not found scenarios
 * Used for 404 responses
 */
public class ResourceNotFoundException extends RuntimeException {
    
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
