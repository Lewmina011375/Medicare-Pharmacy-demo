package com.onlinepharmacy.medicare.controller;

import com.onlinepharmacy.medicare.model.Medicine;
import com.onlinepharmacy.medicare.service.MedicineService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medicines")
@RequiredArgsConstructor
public class MedicineController {

    private final MedicineService medicineService;

    @GetMapping
    public List<Medicine> findAll() {
        return medicineService.findAll();
    }

    @GetMapping("/search")
    public List<Medicine> searchByName(@RequestParam String name) {
        return medicineService.searchByName(name);
    }

    @GetMapping("/category/{category}")
    public List<Medicine> findByCategory(@PathVariable String category) {
        return medicineService.findByCategory(category);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Medicine> findById(@PathVariable Long id) {
        return medicineService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Medicine create(@Valid @RequestBody Medicine medicine) {
        return medicineService.create(medicine);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Medicine> update(@PathVariable Long id, @Valid @RequestBody Medicine medicine) {
        try {
            return ResponseEntity.ok(medicineService.update(id, medicine));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        medicineService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
