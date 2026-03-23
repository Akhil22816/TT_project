package com.example.jfs_backend.controller;

import com.example.jfs_backend.dto.FeedbackDto;
import com.example.jfs_backend.dto.FeedbackStatusUpdateRequest;
import com.example.jfs_backend.models.User;
import com.example.jfs_backend.service.FeedbackService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/feedbacks")
@RequiredArgsConstructor
public class FeedbackController {

    private final FeedbackService feedbackService;

    @GetMapping
    public ResponseEntity<List<FeedbackDto>> getFeedbacks(Authentication authentication) {
        boolean isAdmin = authentication.getAuthorities().contains(new SimpleGrantedAuthority("ROLE_ADMIN"));
        if (isAdmin) {
            return ResponseEntity.ok(feedbackService.getAllFeedbacks());
        } else {
            return ResponseEntity.ok(feedbackService.getFeedbacksByUser(authentication.getName()));
        }
    }

    @PostMapping
    public ResponseEntity<FeedbackDto> createFeedback(
            @RequestBody FeedbackDto feedbackDto,
            Authentication authentication
    ) {
        return ResponseEntity.ok(feedbackService.createFeedback(feedbackDto, authentication.getName()));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<FeedbackDto> updateStatus(
            @PathVariable Long id,
            @RequestBody FeedbackStatusUpdateRequest request
    ) {
        return ResponseEntity.ok(feedbackService.updateFeedbackStatus(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFeedback(@PathVariable Long id) {
        feedbackService.deleteFeedback(id);
        return ResponseEntity.ok().build();
    }
}
