package com.fixmyspace.repository;

import com.fixmyspace.entity.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Map;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

    List<Complaint> findBySubmittedByIdOrderByCreatedAtDesc(Long userId);

    List<Complaint> findByAssignedWorkerIdOrderByCreatedAtDesc(Long workerId);

    List<Complaint> findAllByOrderByCreatedAtDesc();

    long countByStatus(Complaint.Status status);

    @Query("SELECT c.category as name, COUNT(c) as count FROM Complaint c GROUP BY c.category")
    List<Map<String, Object>> countByCategory();

    @Query("SELECT MONTH(c.createdAt) as month, COUNT(c) as count FROM Complaint c GROUP BY MONTH(c.createdAt) ORDER BY MONTH(c.createdAt)")
    List<Map<String, Object>> countByMonth();

    @Query("SELECT c FROM Complaint c WHERE " +
           "(:search IS NULL OR LOWER(c.title) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(c.location) LIKE LOWER(CONCAT('%', :search, '%'))) AND " +
           "(:status IS NULL OR c.status = :status) AND " +
           "(:priority IS NULL OR c.priority = :priority) AND " +
           "(:userId IS NULL OR c.submittedBy.id = :userId) AND " +
           "(:workerId IS NULL OR c.assignedWorker.id = :workerId) " +
           "ORDER BY c.createdAt DESC")
    List<Complaint> search(@Param("search") String search,
                           @Param("status") Complaint.Status status,
                           @Param("priority") Complaint.Priority priority,
                           @Param("userId") Long userId,
                           @Param("workerId") Long workerId);
}
