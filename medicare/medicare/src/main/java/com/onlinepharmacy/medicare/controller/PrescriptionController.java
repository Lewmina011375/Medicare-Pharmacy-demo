package com.onlinepharmacy.medicare.controller;

import com.onlinepharmacy.medicare.model.Prescription;
import com.onlinepharmacy.medicare.service.PrescriptionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/prescriptions")
@RequiredArgsConstructor
public class PrescriptionController {

    private final PrescriptionService prescriptionService;

    @GetMapping
    public List<Prescription> findAll() {
        return prescriptionService.findAll();
    }

    @GetMapping("/my-prescriptions")
    public List<Prescription> findMyPrescriptions(@RequestHeader(value = "Authorization", required = false) String auth) {
        Long userId = getUserIdFromAuth(auth);
        return prescriptionService.findByUserId(userId);
    }

    @PostMapping
    public ResponseEntity<Prescription> create(@RequestBody CreateRequest request,
                                              @RequestHeader(value = "Authorization", required = false) String auth) {
        Long userId = getUserIdFromAuth(auth);
        try {
            Prescription p = prescriptionService.create(userId, request.fileUrl());
            return ResponseEntity.ok(p);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Prescription> updateStatus(@PathVariable Long id, @RequestBody StatusRequest request) {
        try {
            Prescription.Status status = Prescription.Status.valueOf(request.status().toUpperCase());
            Prescription p = prescriptionService.updateStatus(id, status, request.adminNotes());
            return ResponseEntity.ok(p);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }

    private Long getUserIdFromAuth(String auth) {
        if (auth == null || !auth.startsWith("Bearer ")) {
            throw new IllegalArgumentException("Authorization required");
        }
        try {
            return Long.parseLong(auth.substring(7).trim());
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException("Invalid token");
        }
    }

    public record CreateRequest(String fileUrl) {}
    public record StatusRequest(String status, String adminNotes) {}
}
