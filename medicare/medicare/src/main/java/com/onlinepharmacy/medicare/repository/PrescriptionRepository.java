package com.onlinepharmacy.medicare.repository;

import com.onlinepharmacy.medicare.model.Prescription;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PrescriptionRepository extends JpaRepository<Prescription, Long> {

    List<Prescription> findByUser_IdOrderByCreatedAtDesc(Long userId);

    List<Prescription> findByStatusOrderByCreatedAtDesc(Prescription.Status status);
}
