package com.fixmyspace.entity;

import lombok.*;

import javax.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "complaint_history")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class ComplaintHistory {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "complaint_id", nullable = false)
    private Complaint complaint;

    @Enumerated(EnumType.STRING)
    private Complaint.Status status;

    private String remarks;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "changed_by_id")
    private User changedBy;

    private LocalDateTime changedAt;

    @PrePersist
    protected void onCreate() { if (changedAt == null) changedAt = LocalDateTime.now(); }
}
