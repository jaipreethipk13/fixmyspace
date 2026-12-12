package com.fixmyspace.dto;

import com.fixmyspace.entity.Complaint;
import com.fixmyspace.entity.User;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

public class Dtos {

    @Data
    public static class LoginRequest {
        private String email;
        private String password;
    }

    @Data
    public static class RegisterRequest {
        private String name;
        private String email;
        private String password;
        private User.Role role;
    }

    @Data
    public static class AuthResponse {
        private String token;
        private UserDto user;
    }

    @Data
    public static class UserDto {
        private Long id;
        private String name;
        private String email;
        private String role;
        private Integer assignedCount;
        private Integer completedCount;
    }

    @Data
    public static class ComplaintRequest {
        private String title;
        private String category;
        private String description;
        private String location;
        private Complaint.Priority priority;
    }

    @Data
    public static class ComplaintResponse {
        private Long id;
        private String title;
        private String category;
        private String description;
        private String location;
        private String priority;
        private String status;
        private String imageUrl;
        private UserDto submittedBy;
        private UserDto assignedWorker;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;
    }

    @Data
    public static class HistoryResponse {
        private Long id;
        private String status;
        private String remarks;
        private UserDto changedBy;
        private LocalDateTime changedAt;
    }

    @Data
    public static class AssignRequest {
        private Long workerId;
    }

    @Data
    public static class StatusUpdateRequest {
        private String status;
        private String remarks;
    }

    @Data
    public static class StatsResponse {
        private long total;
        private long pending;
        private long assigned;
        private long inProgress;
        private long completed;
        private long rejected;
        private List<Map<String, Object>> byCategory;
        private List<Map<String, Object>> monthly;
    }

    @Data
    public static class ForgotPasswordRequest {
        private String email;
    }
}
