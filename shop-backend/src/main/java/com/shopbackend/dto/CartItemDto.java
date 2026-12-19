package com.shopbackend.dto;

import jakarta.validation.constraints.*;

public class CartItemDto {
  @NotNull private Long productId;
  @NotNull @Min(1) private Integer quantity;

  public Long getProductId() { return productId; }
  public void setProductId(Long p) { this.productId = p; }
  public Integer getQuantity() { return quantity; }
  public void setQuantity(Integer q) { this.quantity = q; }
}
