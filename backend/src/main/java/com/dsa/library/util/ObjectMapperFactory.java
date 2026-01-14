package com.dsa.library.util;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;

/**
 * Factory Pattern: Centralized creation of ObjectMapper instances
 * Ensures consistent configuration across the application
 * Follows Single Responsibility Principle (SOLID)
 */
public class ObjectMapperFactory {
    
    private static ObjectMapper instance;
    
    /**
     * Creates a configured ObjectMapper instance
     * Uses Singleton pattern for ObjectMapper (thread-safe and reusable)
     * 
     * @return Configured ObjectMapper instance
     */
    public static ObjectMapper create() {
        if (instance == null) {
            synchronized (ObjectMapperFactory.class) {
                if (instance == null) {
                    instance = new ObjectMapper();
                    instance.registerModule(new JavaTimeModule());
                    instance.disable(SerializationFeature.WRITE_DATES_AS_TIMESTAMPS);
                }
            }
        }
        return instance;
    }
    
    /**
     * Creates a new ObjectMapper instance (non-singleton)
     * Useful when you need an independent instance
     * 
     * @return New configured ObjectMapper instance
     */
    public static ObjectMapper createNew() {
        ObjectMapper mapper = new ObjectMapper();
        mapper.registerModule(new JavaTimeModule());
        mapper.disable(SerializationFeature.WRITE_DATES_AS_TIMESTAMPS);
        return mapper;
    }
}
