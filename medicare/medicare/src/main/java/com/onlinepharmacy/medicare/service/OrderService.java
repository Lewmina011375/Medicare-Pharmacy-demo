package com.onlinepharmacy.medicare.service;

import com.onlinepharmacy.medicare.model.*;
import com.onlinepharmacy.medicare.repository.MedicineRepository;
import com.onlinepharmacy.medicare.repository.OrderRepository;
import com.onlinepharmacy.medicare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final MedicineRepository medicineRepository;

    public List<Order> findAll() {
        return orderRepository.findAll();
    }

    public Optional<Order> findById(Long id) {
        return orderRepository.findById(id);
    }

    public List<Order> findByUserId(Long userId) {
        return orderRepository.findByUser_IdOrderByCreatedAtDesc(userId);
    }

    @Transactional
    public Order createOrder(Long userId, List<OrderItemRequest> items) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + userId));

        Order order = Order.builder()
                .user(user)
                .status(Order.OrderStatus.PENDING)
                .totalAmount(BigDecimal.ZERO)
                .createdAt(java.time.LocalDateTime.now())
                .build();

        BigDecimal total = BigDecimal.ZERO;
        for (OrderItemRequest req : items) {
            Medicine medicine = medicineRepository.findById(req.medicineId())
                    .orElseThrow(() -> new IllegalArgumentException("Medicine not found: " + req.medicineId()));
            if (medicine.getStockQuantity() < req.quantity()) {
                throw new IllegalArgumentException("Insufficient stock for: " + medicine.getName());
            }
            BigDecimal lineTotal = medicine.getPrice().multiply(BigDecimal.valueOf(req.quantity()));
            total = total.add(lineTotal);

            OrderItem item = OrderItem.builder()
                    .order(order)
                    .medicine(medicine)
                    .quantity(req.quantity())
                    .unitPrice(medicine.getPrice())
                    .build();
            order.getItems().add(item);
            medicine.setStockQuantity(medicine.getStockQuantity() - req.quantity());
        }
        order.setTotalAmount(total);
        return orderRepository.save(order);
    }

    @Transactional
    public Order updateStatus(Long id, Order.OrderStatus status) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Order not found: " + id));
        order.setStatus(status);
        return orderRepository.save(order);
    }

    @Transactional
    public Order cancelOrder(Long id, Long userId) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Order not found: " + id));
        if (!order.getUser().getId().equals(userId)) {
            throw new IllegalArgumentException("Not authorized to cancel this order");
        }
        if (order.getStatus() != Order.OrderStatus.PENDING && order.getStatus() != Order.OrderStatus.CONFIRMED) {
            throw new IllegalArgumentException("Order cannot be cancelled in current status");
        }
        for (OrderItem item : order.getItems()) {
            Medicine m = item.getMedicine();
            m.setStockQuantity(m.getStockQuantity() + item.getQuantity());
        }
        order.setStatus(Order.OrderStatus.CANCELLED);
        return orderRepository.save(order);
    }

    public record OrderItemRequest(Long medicineId, int quantity) {}
}
