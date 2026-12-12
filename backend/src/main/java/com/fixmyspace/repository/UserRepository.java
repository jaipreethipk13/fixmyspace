package com.fixmyspace.repository;

import com.fixmyspace.entity.Complaint;
import com.fixmyspace.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    List<User> findByRole(User.Role role);

    @Query("SELECT COUNT(c) FROM Complaint c WHERE c.assignedWorker.id = :workerId")
    int countAssigned(Long workerId);

    @Query("SELECT COUNT(c) FROM Complaint c WHERE c.assignedWorker.id = :workerId AND c.status = :status")
    int countByWorkerAndStatus(@Param("workerId") Long workerId, @Param("status") Complaint.Status status);
}
