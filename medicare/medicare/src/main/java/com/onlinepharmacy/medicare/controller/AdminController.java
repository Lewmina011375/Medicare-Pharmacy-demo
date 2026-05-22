package com.onlinepharmacy.medicare.controller;

import com.onlinepharmacy.medicare.model.Medicine;
import com.onlinepharmacy.medicare.model.Order;
import com.onlinepharmacy.medicare.repository.MedicineRepository;
import com.onlinepharmacy.medicare.repository.OrderRepository;
import com.onlinepharmacy.medicare.repository.UserRepository;
import com.onlinepharmacy.medicare.service.SystemConfigService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final UserRepository userRepository;
    private final MedicineRepository medicineRepository;
    private final OrderRepository orderRepository;
    private final SystemConfigService configService;

    @GetMapping("/stats")
    public StatsResponse getStats() {
        long totalUsers = userRepository.count();
        long totalMedicines = medicineRepository.count();
        long totalOrders = orderRepository.count();

        long activeOrders = orderRepository.findAll().stream()
                .filter(order -> order.getStatus() == Order.OrderStatus.PENDING
                        || order.getStatus() == Order.OrderStatus.CONFIRMED
                        || order.getStatus() == Order.OrderStatus.SHIPPED)
                .count();

        BigDecimal totalRevenue = orderRepository.findAll().stream()
                .map(Order::getTotalAmount)
                .filter(Objects::nonNull)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return new StatsResponse(totalUsers, totalMedicines, totalOrders, activeOrders, totalRevenue);
    }

    @GetMapping("/reports/sales")
    public SalesReportResponse getSalesReport(@RequestParam(defaultValue = "monthly") String range) {
        List<Order> orders = orderRepository.findAll();
        LocalDateTime cutoff = switch (range.toLowerCase()) {
            case "daily" -> LocalDate.now().atStartOfDay();
            case "weekly" -> LocalDate.now().minusDays(7).atStartOfDay();
            default -> LocalDate.now().minusMonths(1).atStartOfDay();
        };

        BigDecimal total = orders.stream()
                .filter(o -> o.getCreatedAt() != null && o.getCreatedAt().isAfter(cutoff))
                .map(Order::getTotalAmount)
                .filter(Objects::nonNull)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        long count = orders.stream()
                .filter(o -> o.getCreatedAt() != null && o.getCreatedAt().isAfter(cutoff))
                .count();

        return new SalesReportResponse(total, count, range);
    }

    @GetMapping("/reports/top-medicines")
    public List<TopMedicineDto> getTopMedicines(@RequestParam(defaultValue = "5") int limit) {
        Map<Long, Long> qtyByMedicine = new HashMap<>();
        orderRepository.findAllWithItems().stream()
                .flatMap(o -> o.getItems().stream())
                .forEach(item -> {
                    Long mid = item.getMedicine().getId();
                    qtyByMedicine.merge(mid, (long) item.getQuantity(), Long::sum);
                });

        return qtyByMedicine.entrySet().stream()
                .sorted(Map.Entry.<Long, Long>comparingByValue().reversed())
                .limit(limit)
                .map(e -> {
                    Medicine m = medicineRepository.findById(e.getKey()).orElse(null);
                    return new TopMedicineDto(m != null ? m.getName() : "Unknown", e.getValue());
                })
                .toList();
    }

    @GetMapping("/reports/customer-activity")
    public List<CustomerActivityDto> getCustomerActivity() {
        Map<Long, Long> orderCountByUser = new HashMap<>();
        Map<Long, BigDecimal> totalByUser = new HashMap<>();
        orderRepository.findAll().forEach(o -> {
            Long uid = o.getUser().getId();
            orderCountByUser.merge(uid, 1L, Long::sum);
            totalByUser.merge(uid, o.getTotalAmount() != null ? o.getTotalAmount() : BigDecimal.ZERO, BigDecimal::add);
        });

        return orderCountByUser.entrySet().stream()
                .map(e -> {
                    var u = userRepository.findById(e.getKey()).orElse(null);
                    return new CustomerActivityDto(
                            u != null ? u.getFullName() : "Unknown",
                            u != null ? u.getEmail() : "",
                            e.getValue(),
                            totalByUser.getOrDefault(e.getKey(), BigDecimal.ZERO)
                    );
                })
                .sorted((a, b) -> Long.compare(b.orderCount(), a.orderCount()))
                .limit(10)
                .toList();
    }

    @GetMapping("/settings")
    public Map<String, String> getSettings() {
        return configService.getAll();
    }

    @PutMapping("/settings")
    public Map<String, String> saveSettings(@RequestBody Map<String, String> config) {
        configService.saveAll(config);
        return configService.getAll();
    }

    public record StatsResponse(long totalUsers, long totalMedicines, long totalOrders, long activeOrders, BigDecimal totalRevenue) {}
    public record SalesReportResponse(BigDecimal total, long orderCount, String range) {}
    public record TopMedicineDto(String medicineName, long quantitySold) {}
    public record CustomerActivityDto(String fullName, String email, long orderCount, BigDecimal totalSpent) {}
}

