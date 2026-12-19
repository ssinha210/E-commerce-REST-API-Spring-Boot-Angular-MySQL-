package com.shopbackend.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public class ProductCreateDto {
  @NotBlank private String name;
  private String description;
  @NotNull @DecimalMin("0.0") private BigDecimal price;
  @NotNull @Min(0) private Integer stock;

  public String getName() { return name; }
  public void setName(String n) { this.name = n; }
  public String getDescription() { return description; }
  public void setDescription(String d) { this.description = d; }
  public BigDecimal getPrice() { return price; }
  public void setPrice(BigDecimal p) { this.price = p; }
  public Integer getStock() { return stock; }
  public void setStock(Integer s) { this.stock = s; }
}
