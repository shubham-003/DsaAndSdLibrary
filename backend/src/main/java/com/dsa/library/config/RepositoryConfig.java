package com.dsa.library.config;

import com.dsa.library.repository.FileRepository;
import com.dsa.library.repository.JsonFileRepository;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Configuration class for repository beans
 * Uses Dependency Injection and Strategy Pattern
 * Allows easy switching between different repository implementations
 * Follows Open/Closed Principle (SOLID) - open for extension, closed for modification
 */
@Configuration
public class RepositoryConfig {

    /**
     * Creates FileRepository bean
     * Currently uses JsonFileRepository, but can be easily swapped
     * Future: Can add DatabaseRepository, CloudStorageRepository, etc.
     */
    @Bean
    public FileRepository fileRepository() {
        return new JsonFileRepository();
    }
}
