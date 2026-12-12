package com.fixmyspace.controller;

import com.fixmyspace.dto.Dtos.*;
import com.fixmyspace.entity.Complaint;
import com.fixmyspace.entity.User;
import com.fixmyspace.service.ComplaintService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/complaints")
@RequiredArgsConstructor
public class ComplaintController {

    private final ComplaintService complaintService;

    @GetMapping
    public ResponseEntity<List<ComplaintResponse>> getAll(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String priority,
            @RequestParam(required = false) Long assignedTo,
            @AuthenticationPrincipal User user) {

        Long userId   = user.getRole() == User.Role.USER   ? user.getId() : null;
        Long workerId = user.getRole() == User.Role.WORKER ? user.getId() : assignedTo;

        return ResponseEntity.ok(complaintService.getAll(search, status, priority, userId, workerId));
    }

    @GetMapping("/stats")
    public ResponseEntity<StatsResponse> getStats(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(complaintService.getStats(user));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ComplaintResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(complaintService.getById(id));
    }

    @PostMapping
    public ResponseEntity<ComplaintResponse> create(
            @RequestParam String title,
            @RequestParam String category,
            @RequestParam String description,
            @RequestParam String location,
            @RequestParam(defaultValue = "MEDIUM") String priority,
            @RequestParam(required = false) MultipartFile image,
            @AuthenticationPrincipal User user) {

        ComplaintRequest req = new ComplaintRequest();
        req.setTitle(title);
        req.setCategory(category);
        req.setDescription(description);
        req.setLocation(location);
        req.setPriority(Complaint.Priority.valueOf(priority));
        return ResponseEntity.ok(complaintService.create(req, image, user));
    }

    @PutMapping("/{id}/assign")
    public ResponseEntity<ComplaintResponse> assign(
            @PathVariable Long id,
            @RequestBody AssignRequest req,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(complaintService.assign(id, req.getWorkerId(), user));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<ComplaintResponse> updateStatus(
            @PathVariable Long id,
            @RequestBody StatusUpdateRequest req,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(complaintService.updateStatus(id, req.getStatus(), req.getRemarks(), user));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        complaintService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/history")
    public ResponseEntity<List<HistoryResponse>> getHistory(@PathVariable Long id) {
        return ResponseEntity.ok(complaintService.getHistory(id));
    }
}
