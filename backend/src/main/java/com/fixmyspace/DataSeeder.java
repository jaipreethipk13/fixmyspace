package com.fixmyspace;

import com.fixmyspace.entity.Complaint;
import com.fixmyspace.entity.ComplaintHistory;
import com.fixmyspace.entity.User;
import com.fixmyspace.repository.ComplaintHistoryRepository;
import com.fixmyspace.repository.ComplaintRepository;
import com.fixmyspace.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
public class DataSeeder {

    private final UserRepository userRepository;
    private final ComplaintRepository complaintRepository;
    private final ComplaintHistoryRepository historyRepository;
    private final PasswordEncoder passwordEncoder;

    @EventListener(ApplicationReadyEvent.class)
    public void seed() {
        User admin = seedUser("Demo Admin", "admin@fixmyspace.com", "admin123", User.Role.ADMIN);
        User user = seedUser("Demo User", "user@fixmyspace.com", "user123", User.Role.USER);
        User worker = seedUser("Demo Worker", "worker@fixmyspace.com", "worker123", User.Role.WORKER);
        if (complaintRepository.count() == 0) {
            seedComplaints(admin, user, worker);
        }
    }

    private User seedUser(String name, String email, String password, User.Role role) {
        return userRepository.findByEmail(email).orElseGet(() -> userRepository.save(User.builder()
                .name(name)
                .email(email)
                .password(passwordEncoder.encode(password))
                .role(role)
                .build()));
    }

    private void seedComplaints(User admin, User user, User worker) {
        save(user, worker, admin, "Broken AC Unit", "HVAC",
                "The air conditioner in Room 204 blows warm air and makes a rattling noise.",
                "Block A, Room 204", Complaint.Priority.HIGH, Complaint.Status.IN_PROGRESS,
                LocalDateTime.now().minusDays(2), "Work started — filter and fan being replaced");
        save(user, null, user, "Water Leakage", "Plumbing",
                "Water is dripping from the corridor ceiling near the stairwell after heavy rain.",
                "Block B, Corridor", Complaint.Priority.URGENT, Complaint.Status.PENDING,
                LocalDateTime.now().minusHours(6), "Complaint submitted");
        save(user, worker, admin, "Elevator Fault", "Elevator",
                "The main lobby elevator stops between floors and the alarm button is unresponsive.",
                "Main Lobby", Complaint.Priority.MEDIUM, Complaint.Status.ASSIGNED,
                LocalDateTime.now().minusDays(1), "Assigned to maintenance worker");
        save(user, worker, worker, "Flickering Lights", "Electrical",
                "Ceiling lights on Floor 3 flicker continuously and two tubes are completely out.",
                "Block C, Floor 3", Complaint.Priority.LOW, Complaint.Status.COMPLETED,
                LocalDateTime.now().minusMonths(1), "Tubes replaced and circuit checked");
        save(user, null, user, "Loose Door Handle", "Structural",
                "The door handle on Room 110 is loose and the latch does not catch.",
                "Block A, Room 110", Complaint.Priority.MEDIUM, Complaint.Status.PENDING,
                LocalDateTime.now().minusDays(4), "Complaint submitted");
        save(user, worker, admin, "Internet Outage", "Internet/IT",
                "Wi-Fi drops every few minutes in the admin office. Wired ports are also unstable.",
                "Admin Office, Ground Floor", Complaint.Priority.HIGH, Complaint.Status.IN_PROGRESS,
                LocalDateTime.now().minusMonths(2), "Switch replaced; monitoring the link");
    }

    private void save(User submitter, User worker, User actor, String title, String category,
                      String description, String location, Complaint.Priority priority,
                      Complaint.Status status, LocalDateTime createdAt, String remarks) {
        Complaint c = complaintRepository.save(Complaint.builder()
                .title(title)
                .category(category)
                .description(description)
                .location(location)
                .priority(priority)
                .status(status)
                .submittedBy(submitter)
                .assignedWorker(worker)
                .createdAt(createdAt)
                .build());
        historyRepository.save(ComplaintHistory.builder()
                .complaint(c)
                .status(Complaint.Status.PENDING)
                .remarks("Complaint submitted")
                .changedBy(submitter)
                .changedAt(createdAt)
                .build());
        if (status != Complaint.Status.PENDING) {
            historyRepository.save(ComplaintHistory.builder()
                    .complaint(c)
                    .status(status)
                    .remarks(remarks)
                    .changedBy(actor)
                    .changedAt(createdAt.plusHours(3))
                    .build());
        }
    }
}
