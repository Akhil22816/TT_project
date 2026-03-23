package com.example.jfs_backend.dto;

import com.example.jfs_backend.models.FeedbackStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class FeedbackDto {
    private Long id;
    private String title;
    private String description;
    private FeedbackStatus status;
    private Long categoryId;
    private String categoryName;
    private String userEmail;
    private String userName;
}
