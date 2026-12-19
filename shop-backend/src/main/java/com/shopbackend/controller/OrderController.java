package com.shopbackend.controller;

import com.shopbackend.dto.OrderDto;
import com.shopbackend.entity.User;
import com.shopbackend.service.OrderService;
import com.shopbackend.service.UserService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
  private final OrderService orders;
  private final UserService users;
  public OrderController(OrderService orders, UserService users) {
    this.orders = orders; this.users = users;
  }

  private User me(Authentication auth) { return users.requireByEmail(auth.getName()); }

  @PostMapping
  public OrderDto place(Authentication auth) { return orders.placeFromCart(me(auth)); }

  @GetMapping
  public List<OrderDto> mine(Authentication auth) { return orders.listMine(me(auth)); }

  @PutMapping("/{id}/status")
  @PreAuthorize("hasRole('ADMIN')")
  public OrderDto updateStatus(@PathVariable Long id, @RequestBody Map<String,String> body) {
    return orders.updateStatus(id, body.get("status"));
  }
}
