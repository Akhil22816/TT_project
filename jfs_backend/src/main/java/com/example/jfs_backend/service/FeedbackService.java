package com.example.jfs_backend.service;

import com.example.jfs_backend.dto.FeedbackDto;
import com.example.jfs_backend.dto.FeedbackStatusUpdateRequest;
import com.example.jfs_backend.models.Feedback;
import com.example.jfs_backend.models.FeedbackStatus;
import com.example.jfs_backend.models.Role;
import com.example.jfs_backend.models.ServiceCategory;
import com.example.jfs_backend.models.User;
import com.example.jfs_backend.repository.FeedbackRepository;
import com.example.jfs_backend.repository.ServiceCategoryRepository;
import com.example.jfs_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;
    private final ServiceCategoryRepository categoryRepository;
    private final UserRepository userRepository;

    public List<FeedbackDto> getAllFeedbacks() {
        return feedbackRepository.findAll().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public List<FeedbackDto> getFeedbacksByUser(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        return feedbackRepository.findByUserId(user.getId()).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public FeedbackDto createFeedback(FeedbackDto feedbackDto, String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        ServiceCategory category = categoryRepository.findById(feedbackDto.getCategoryId()).orElseThrow();

        Feedback feedback = Feedback.builder()
                .title(feedbackDto.getTitle())
                .description(feedbackDto.getDescription())
                .status(FeedbackStatus.PENDING)
                .category(category)
                .user(user)
                .build();
        
        return mapToDto(feedbackRepository.save(feedback));
    }

    public FeedbackDto updateFeedbackStatus(Long id, FeedbackStatusUpdateRequest request) {
        Feedback feedback = feedbackRepository.findById(id).orElseThrow();
        feedback.setStatus(request.getStatus());
        return mapToDto(feedbackRepository.save(feedback));
    }

    public void deleteFeedback(Long id) {
        feedbackRepository.deleteById(id);
    }

    private FeedbackDto mapToDto(Feedback feedback) {
        return FeedbackDto.builder()
                .id(feedback.getId())
                .title(feedback.getTitle())
                .description(feedback.getDescription())
                .status(feedback.getStatus())
                .categoryId(feedback.getCategory().getId())
                .categoryName(feedback.getCategory().getName())
                .userEmail(feedback.getUser().getEmail())
                .userName(feedback.getUser().getName())
                .build();
    }
}
