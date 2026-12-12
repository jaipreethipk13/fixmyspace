package com.fixmyspace.service;

import com.fixmyspace.dto.Dtos.*;
import com.fixmyspace.entity.Complaint;
import com.fixmyspace.entity.ComplaintHistory;
import com.fixmyspace.entity.User;
import com.fixmyspace.exception.AppException;
import com.fixmyspace.repository.ComplaintHistoryRepository;
import com.fixmyspace.repository.ComplaintRepository;
import com.fixmyspace.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final ComplaintHistoryRepository historyRepository;
    private final UserRepository userRepository;
    private final UserService userService;
    private final S3Service s3Service;

    public ComplaintResponse create(ComplaintRequest req, MultipartFile image, User submitter) {
        String imageUrl = null;
        if (image != null && !image.isEmpty()) {
            try { imageUrl = s3Service.uploadFile(image); } catch (Exception ignored) {}
        }
        Complaint c = Complaint.builder()
                .title(req.getTitle()).category(req.getCategory())
                .description(req.getDescription()).location(req.getLocation())
                .priority(req.getPriority() != null ? req.getPriority() : Complaint.Priority.MEDIUM)
                .status(Complaint.Status.PENDING)
                .imageUrl(imageUrl).submittedBy(submitter)
                .build();
        c = complaintRepository.save(c);
        addHistory(c, Complaint.Status.PENDING, "Complaint submitted", submitter);
        return toResponse(c);
    }

    public List<ComplaintResponse> getAll(String search, String status, String priority, Long userId, Long workerId) {
        Complaint.Status s = status != null && !status.isBlank() ? Complaint.Status.valueOf(status) : null;
        Complaint.Priority p = priority != null && !priority.isBlank() ? Complaint.Priority.valueOf(priority) : null;
        return complaintRepository.search(search, s, p, userId, workerId)
                .stream().map(this::toResponse).toList();
    }

    public ComplaintResponse getById(Long id) {
        return toResponse(findById(id));
    }

    public ComplaintResponse assign(Long id, Long workerId, User admin) {
        Complaint c = findById(id);
        User worker = userRepository.findById(workerId).orElseThrow(() -> new AppException("Worker not found"));
        c.setAssignedWorker(worker);
        c.setStatus(Complaint.Status.ASSIGNED);
        c = complaintRepository.save(c);
        addHistory(c, Complaint.Status.ASSIGNED, "Assigned to " + worker.getName(), admin);
        return toResponse(c);
    }

    public ComplaintResponse updateStatus(Long id, String status, String remarks, User changedBy) {
        Complaint c = findById(id);
        Complaint.Status newStatus = Complaint.Status.valueOf(status);
        c.setStatus(newStatus);
        c = complaintRepository.save(c);
        addHistory(c, newStatus, remarks, changedBy);
        return toResponse(c);
    }

    public void delete(Long id) {
        complaintRepository.deleteById(id);
    }

    public List<HistoryResponse> getHistory(Long id) {
        return historyRepository.findByComplaintIdOrderByChangedAtAsc(id)
                .stream().map(this::toHistoryResponse).toList();
    }

    public StatsResponse getStats(User user) {
        StatsResponse stats = new StatsResponse();
        if (user.getRole() == User.Role.ADMIN) {
            stats.setTotal(complaintRepository.count());
            stats.setPending(complaintRepository.countByStatus(Complaint.Status.PENDING));
            stats.setAssigned(complaintRepository.countByStatus(Complaint.Status.ASSIGNED));
            stats.setInProgress(complaintRepository.countByStatus(Complaint.Status.IN_PROGRESS));
            stats.setCompleted(complaintRepository.countByStatus(Complaint.Status.COMPLETED));
            stats.setRejected(complaintRepository.countByStatus(Complaint.Status.REJECTED));
            stats.setByCategory(complaintRepository.countByCategory().stream().map(m -> {
                Map<String, Object> r = new HashMap<>();
                r.put("name", m.get("name")); r.put("count", m.get("count")); return r;
            }).toList());
            stats.setMonthly(complaintRepository.countByMonth().stream().map(m -> {
                Map<String, Object> r = new HashMap<>();
                r.put("month", monthName(m.get("month"))); r.put("count", m.get("count")); return r;
            }).toList());
            return stats;
        }

        List<Complaint> mine = user.getRole() == User.Role.WORKER
                ? complaintRepository.findByAssignedWorkerIdOrderByCreatedAtDesc(user.getId())
                : complaintRepository.findBySubmittedByIdOrderByCreatedAtDesc(user.getId());
        stats.setTotal(mine.size());
        stats.setPending(mine.stream().filter(c -> c.getStatus() == Complaint.Status.PENDING).count());
        stats.setAssigned(mine.stream().filter(c -> c.getStatus() == Complaint.Status.ASSIGNED).count());
        stats.setInProgress(mine.stream().filter(c -> c.getStatus() == Complaint.Status.IN_PROGRESS).count());
        stats.setCompleted(mine.stream().filter(c -> c.getStatus() == Complaint.Status.COMPLETED).count());
        stats.setRejected(mine.stream().filter(c -> c.getStatus() == Complaint.Status.REJECTED).count());
        return stats;
    }

    private String monthName(Object month) {
        String[] names = {"", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"};
        int n = month instanceof Number ? ((Number) month).intValue() : 0;
        return n >= 1 && n <= 12 ? names[n] : String.valueOf(month);
    }

    private void addHistory(Complaint c, Complaint.Status status, String remarks, User changedBy) {
        ComplaintHistory h = ComplaintHistory.builder()
                .complaint(c).status(status).remarks(remarks).changedBy(changedBy).build();
        historyRepository.save(h);
    }

    private Complaint findById(Long id) {
        return complaintRepository.findById(id).orElseThrow(() -> new AppException("Complaint not found"));
    }

    public ComplaintResponse toResponse(Complaint c) {
        ComplaintResponse r = new ComplaintResponse();
        r.setId(c.getId()); r.setTitle(c.getTitle()); r.setCategory(c.getCategory());
        r.setDescription(c.getDescription()); r.setLocation(c.getLocation());
        r.setPriority(c.getPriority().name()); r.setStatus(c.getStatus().name());
        r.setImageUrl(c.getImageUrl()); r.setCreatedAt(c.getCreatedAt()); r.setUpdatedAt(c.getUpdatedAt());
        if (c.getSubmittedBy() != null) r.setSubmittedBy(userService.toDto(c.getSubmittedBy()));
        if (c.getAssignedWorker() != null) r.setAssignedWorker(userService.toDto(c.getAssignedWorker()));
        return r;
    }

    private HistoryResponse toHistoryResponse(ComplaintHistory h) {
        HistoryResponse r = new HistoryResponse();
        r.setId(h.getId()); r.setStatus(h.getStatus().name());
        r.setRemarks(h.getRemarks()); r.setChangedAt(h.getChangedAt());
        if (h.getChangedBy() != null) r.setChangedBy(userService.toDto(h.getChangedBy()));
        return r;
    }
}
