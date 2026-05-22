package com.onlinepharmacy.medicare.controller;

import com.onlinepharmacy.medicare.model.Order;
import com.onlinepharmacy.medicare.service.OrderService;
import com.onlinepharmacy.medicare.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;
    private final UserService userService;

    @GetMapping
    public List<Order> findAll() {
        return orderService.findAll();
    }

    @GetMapping("/my-orders")
    public List<Order> findMyOrders(@RequestHeader(value = "Authorization", required = false) String auth) {
        Long userId = getUserIdFromAuth(auth);
        return orderService.findByUserId(userId);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Order> findById(@PathVariable Long id, @RequestHeader(value = "Authorization", required = false) String auth) {
        Long userId = getUserIdFromAuth(auth);
        return orderService.findById(id)
                .filter(order -> order.getUser().getId().equals(userId))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> createOrder(@RequestBody List<OrderItemRequest> items,
                                        @RequestHeader(value = "Authorization", required = false) String auth) {
        try {
            Long userId = getUserIdFromAuth(auth);
            List<OrderService.OrderItemRequest> serviceItems = items.stream()
                    .map(i -> new OrderService.OrderItemRequest(i.medicineId(), i.quantity()))
                    .collect(Collectors.toList());
            return ResponseEntity.ok(orderService.createOrder(userId, serviceItems));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", e.getMessage()));
        }
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Order> updateStatus(@PathVariable Long id, @RequestBody StatusRequest request) {
        try {
            return ResponseEntity.ok(orderService.updateStatus(id, request.status()));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping("/{id}/cancel")
    public ResponseEntity<Order> cancelOrder(@PathVariable Long id, @RequestHeader(value = "Authorization", required = false) String auth) {
        Long userId = getUserIdFromAuth(auth);
        try {
            return ResponseEntity.ok(orderService.cancelOrder(id, userId));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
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

    public record OrderItemRequest(Long medicineId, int quantity) {}
    public record StatusRequest(Order.OrderStatus status) {}
}
