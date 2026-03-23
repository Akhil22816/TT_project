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
public class FeedbackStatusUpdateRequest {
    private FeedbackStatus status;
}
