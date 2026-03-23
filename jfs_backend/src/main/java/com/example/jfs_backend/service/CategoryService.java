package com.example.jfs_backend.service;

import com.example.jfs_backend.dto.CategoryDto;
import com.example.jfs_backend.models.ServiceCategory;
import com.example.jfs_backend.repository.ServiceCategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final ServiceCategoryRepository categoryRepository;

    public List<CategoryDto> getAllCategories() {
        return categoryRepository.findAll().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public CategoryDto createCategory(CategoryDto categoryDto) {
        ServiceCategory category = ServiceCategory.builder()
                .name(categoryDto.getName())
                .description(categoryDto.getDescription())
                .build();
        ServiceCategory saved = categoryRepository.save(category);
        return mapToDto(saved);
    }
    
    public void deleteCategory(Long id) {
        categoryRepository.deleteById(id);
    }

    private CategoryDto mapToDto(ServiceCategory category) {
        return CategoryDto.builder()
                .id(category.getId())
                .name(category.getName())
                .description(category.getDescription())
                .build();
    }
}
