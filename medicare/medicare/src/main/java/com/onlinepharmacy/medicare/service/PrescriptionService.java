package com.onlinepharmacy.medicare.service;

import com.onlinepharmacy.medicare.model.Prescription;
import com.onlinepharmacy.medicare.model.User;
import com.onlinepharmacy.medicare.repository.PrescriptionRepository;
import com.onlinepharmacy.medicare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class PrescriptionService {

    private final PrescriptionRepository prescriptionRepository;
    private final UserRepository userRepository;

    public List<Prescription> findAll() {
        return prescriptionRepository.findAll();
    }

    public Optional<Prescription> findById(Long id) {
        return prescriptionRepository.findById(id);
    }

    public List<Prescription> findByUserId(Long userId) {
        return prescriptionRepository.findByUser_IdOrderByCreatedAtDesc(userId);
    }

    @Transactional
    public Prescription create(Long userId, String fileUrl) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + userId));
        Prescription p = Prescription.builder()
                .user(user)
                .fileUrl(fileUrl)
                .status(Prescription.Status.PENDING)
                .build();
        return prescriptionRepository.save(p);
    }

    @Transactional
    public Prescription updateStatus(Long id, Prescription.Status status, String adminNotes) {
        Prescription p = prescriptionRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Prescription not found: " + id));
        p.setStatus(status);
        if (adminNotes != null) {
            p.setAdminNotes(adminNotes);
        }
        return prescriptionRepository.save(p);
    }
}
