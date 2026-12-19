package com.shopbackend.service;

import com.shopbackend.dto.*;
import com.shopbackend.entity.*;
import com.shopbackend.exception.GlobalExceptionHandler.ApiException;
import com.shopbackend.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.*;

@Service
public class CartService {
  private final CartItemRepository cartItems;
  private final ProductRepository products;

  public CartService(CartItemRepository cartItems, ProductRepository products) {
    this.cartItems = cartItems; this.products = products;
  }

  public List<Map<String,Object>> listForUser(Long userId) {
    return cartItems.findByUserId(userId).stream().map(ci -> {
      Map<String,Object> m = new LinkedHashMap<>();
      m.put("id", ci.getId());
      m.put("productId", ci.getProduct().getId());
      m.put("productName", ci.getProduct().getName());
      m.put("unitPrice", ci.getProduct().getPrice());
      m.put("quantity", ci.getQuantity());
      m.put("lineTotal", ci.getProduct().getPrice().multiply(BigDecimal.valueOf(ci.getQuantity())));
      return m;
    }).toList();
  }

  @Transactional
  public void add(User user, CartItemDto dto) {
    Product p = products.findById(dto.getProductId())
      .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Product not found"));
    CartItem item = cartItems.findByUserIdAndProductId(user.getId(), p.getId())
      .orElseGet(() -> {
        CartItem ci = new CartItem();
        ci.setUser(user);
        ci.setProduct(p);
        ci.setQuantity(0);
        return ci;
      });
    int newQty = item.getQuantity() + dto.getQuantity();
    if (newQty > p.getStock())
      throw new ApiException(HttpStatus.BAD_REQUEST, "Not enough stock");
    item.setQuantity(newQty);
    cartItems.save(item);
  }

  @Transactional
  public void update(User user, Long productId, Integer quantity) {
    if (quantity == null || quantity < 1)
      throw new ApiException(HttpStatus.BAD_REQUEST, "Quantity must be >= 1");
    CartItem item = cartItems.findByUserIdAndProductId(user.getId(), productId)
      .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Cart item not found"));
    if (quantity > item.getProduct().getStock())
      throw new ApiException(HttpStatus.BAD_REQUEST, "Not enough stock");
    item.setQuantity(quantity);
    cartItems.save(item);
  }

  @Transactional
  public void remove(User user, Long productId) {
    CartItem item = cartItems.findByUserIdAndProductId(user.getId(), productId)
      .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Cart item not found"));
    cartItems.delete(item);
  }
}
