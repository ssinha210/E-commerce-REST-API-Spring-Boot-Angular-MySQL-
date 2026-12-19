package com.shopbackend.controller;

import com.shopbackend.dto.CartItemDto;
import com.shopbackend.entity.User;
import com.shopbackend.service.CartService;
import com.shopbackend.service.UserService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
public class CartController {
  private final CartService cart;
  private final UserService users;

  public CartController(CartService cart, UserService users) {
    this.cart = cart; this.users = users;
  }

  private User me(Authentication auth) { return users.requireByEmail(auth.getName()); }

  @GetMapping
  public List<Map<String,Object>> list(Authentication auth) {
    return cart.listForUser(me(auth).getId());
  }

  @PostMapping
  public void add(Authentication auth, @Valid @RequestBody CartItemDto dto) {
    cart.add(me(auth), dto);
  }

  @PutMapping("/{productId}")
  public void update(Authentication auth, @PathVariable Long productId,
                     @RequestParam Integer quantity) {
    cart.update(me(auth), productId, quantity);
  }

  @DeleteMapping("/{productId}")
  public void remove(Authentication auth, @PathVariable Long productId) {
    cart.remove(me(auth), productId);
  }
}
