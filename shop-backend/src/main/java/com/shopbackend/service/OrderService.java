package com.shopbackend.service;

import com.shopbackend.dto.OrderDto;
import com.shopbackend.entity.*;
import com.shopbackend.exception.GlobalExceptionHandler.ApiException;
import com.shopbackend.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.*;

@Service
public class OrderService {
  private final OrderRepository orders;
  private final CartItemRepository cartItems;
  private final ProductRepository products;

  public OrderService(OrderRepository orders, CartItemRepository cartItems, ProductRepository products) {
    this.orders = orders; this.cartItems = cartItems; this.products = products;
  }

  @Transactional
  public OrderDto placeFromCart(User user) {
    List<CartItem> items = cartItems.findByUserId(user.getId());
    if (items.isEmpty())
      throw new ApiException(HttpStatus.BAD_REQUEST, "Cart is empty");

    Order order = new Order();
    order.setUser(user);
    order.setStatus("PLACED");
    BigDecimal total = BigDecimal.ZERO;

    for (CartItem ci : items) {
      Product p = ci.getProduct();
      if (ci.getQuantity() > p.getStock())
        throw new ApiException(HttpStatus.BAD_REQUEST, "Not enough stock for " + p.getName());
      OrderItem oi = new OrderItem();
      oi.setProduct(p);
      oi.setProductName(p.getName());
      oi.setUnitPrice(p.getPrice());
      oi.setQuantity(ci.getQuantity());
      order.addItem(oi);
      total = total.add(p.getPrice().multiply(BigDecimal.valueOf(ci.getQuantity())));
      p.setStock(p.getStock() - ci.getQuantity());
      products.save(p);
    }
    order.setTotal(total);
    Order saved = orders.save(order);
    cartItems.deleteByUserId(user.getId());
    return toDto(saved);
  }

  @Transactional(readOnly = true)
  public List<OrderDto> listMine(User user) {
    return orders.findByUserIdOrderByCreatedAtDesc(user.getId()).stream().map(this::toDto).toList();
  }

  @Transactional
  public OrderDto updateStatus(Long orderId, String status) {
    Order o = orders.findById(orderId)
      .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Order not found"));
    o.setStatus(status.toUpperCase());
    return toDto(orders.save(o));
  }

  private OrderDto toDto(Order o) {
    List<OrderDto.OrderItemDto> items = o.getItems().stream()
      .map(i -> new OrderDto.OrderItemDto(i.getProduct().getId(), i.getProductName(),
        i.getUnitPrice(), i.getQuantity())).toList();
    return new OrderDto(o.getId(), o.getStatus(), o.getTotal(), o.getCreatedAt(), items);
  }
}
