package com.onlinepharmacy.medicare.service;

import com.onlinepharmacy.medicare.model.Medicine;
import com.onlinepharmacy.medicare.repository.MedicineRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class MedicineService {

    private final MedicineRepository medicineRepository;

    public List<Medicine> findAll() {
        return medicineRepository.findAll();
    }

    public Optional<Medicine> findById(Long id) {
        return medicineRepository.findById(id);
    }

    public List<Medicine> searchByName(String name) {
        return medicineRepository.findByNameContainingIgnoreCase(name);
    }

    public List<Medicine> findByCategory(String category) {
        return medicineRepository.findByCategoryIgnoreCase(category);
    }

    @Transactional
    public Medicine create(Medicine medicine) {
        return medicineRepository.save(medicine);
    }

    @Transactional
    public Medicine update(Long id, Medicine updated) {
        Medicine existing = medicineRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Medicine not found: " + id));
        existing.setName(updated.getName());
        existing.setDescription(updated.getDescription());
        existing.setPrice(updated.getPrice());
        existing.setStockQuantity(updated.getStockQuantity());
        existing.setCategory(updated.getCategory());
        existing.setImageUrl(updated.getImageUrl());
        if (updated.getLowStockThreshold() != null) existing.setLowStockThreshold(updated.getLowStockThreshold());
        if (updated.getSupplierName() != null) existing.setSupplierName(updated.getSupplierName());
        return medicineRepository.save(existing);
    }

    public void deleteById(Long id) {
        medicineRepository.deleteById(id);
    }
}
