package com.ayurveda.controller;

import com.ayurveda.entity.Order;
import com.ayurveda.entity.Product;
import com.ayurveda.repository.OrderRepository;
import com.ayurveda.repository.ProductRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private ProductRepository productRepository;
    
    private final ObjectMapper objectMapper = new ObjectMapper();

    @GetMapping
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable String id) {
        return orderRepository.findById(id)
                .map(order -> ResponseEntity.ok().body(order))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Order createOrder(@RequestBody Order order) {
        order.setId(UUID.randomUUID().toString());
        return orderRepository.save(order);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Order> updateOrder(@PathVariable String id, @RequestBody Order orderDetails) {
        return orderRepository.findById(id)
                .map(order -> {
                    String oldStatus = order.getStatus();
                    String newStatus = orderDetails.getStatus();
                    
                    // Update inventory when status changes from PENDING to PROCESSING
                    if ("PENDING".equals(oldStatus) && "PROCESSING".equals(newStatus)) {
                        updateInventory(order.getOrderItems(), false); // Reduce stock
                    }
                    // Restore inventory if order is cancelled from PROCESSING
                    else if ("PROCESSING".equals(oldStatus) && "CANCELLED".equals(newStatus)) {
                        updateInventory(order.getOrderItems(), true); // Restore stock
                    }
                    
                    order.setStatus(newStatus);
                    return ResponseEntity.ok(orderRepository.save(order));
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    private void updateInventory(String orderItemsJson, boolean restore) {
        try {
            List<Map<String, Object>> items = objectMapper.readValue(orderItemsJson, new TypeReference<List<Map<String, Object>>>() {});
            
            for (Map<String, Object> item : items) {
                String productId = (String) item.get("id");
                Integer quantity = (Integer) item.get("quantity");
                
                if (productId != null && quantity != null) {
                    productRepository.findById(productId).ifPresent(product -> {
                        int currentStock = product.getStock();
                        int newStock = restore ? currentStock + quantity : currentStock - quantity;
                        product.setStock(Math.max(0, newStock)); // Ensure stock doesn't go negative
                        productRepository.save(product);
                    });
                }
            }
        } catch (Exception e) {
            System.err.println("Error updating inventory: " + e.getMessage());
        }
    }
}