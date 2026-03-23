package com.example.jfs_backend;

import com.example.jfs_backend.models.ServiceCategory;
import com.example.jfs_backend.repository.ServiceCategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final ServiceCategoryRepository categoryRepository;

    @Override
    public void run(String... args) throws Exception {
        if (categoryRepository.count() == 0) {
            System.out.println("Seeding initial service categories...");
            categoryRepository.saveAll(List.of(
                    ServiceCategory.builder().name("Road Maintenance").description("Potholes, broken asphalt, or missing signs").build(),
                    ServiceCategory.builder().name("Sanitation").description("Garbage collection, public bins, and street cleaning").build(),
                    ServiceCategory.builder().name("Public Transport").description("Bus schedules, transit damages, or Metro issues").build(),
                    ServiceCategory.builder().name("Utilities").description("Water leaks, power outages, and street lighting").build(),
                    ServiceCategory.builder().name("Parks & Recreation").description("Park cleanliness, damaged playground equipment").build()
            ));
            System.out.println("Successfully seeded 5 core categories.");
        }
    }
}
