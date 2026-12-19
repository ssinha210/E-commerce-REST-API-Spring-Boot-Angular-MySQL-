package com.shopbackend.dto;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record OrderDto(Long id, String status, BigDecimal total, Instant createdAt, List<OrderItemDto> items) {
  public record OrderItemDto(Long productId, String productName, BigDecimal unitPrice, Integer quantity) {}
}
