package com.shopbackend.service;

import com.shopbackend.dto.*;
import com.shopbackend.entity.Product;
import com.shopbackend.exception.GlobalExceptionHandler.ApiException;
import com.shopbackend.repository.ProductRepository;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
public class ProductService {
  private final ProductRepository repo;
  public ProductService(ProductRepository repo) { this.repo = repo; }

  public Page<ProductReadDto> list(String q, int page, int size) {
    Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
    Page<Product> result = (q == null || q.isBlank())
      ? repo.findAll(pageable)
      : repo.findByNameContainingIgnoreCase(q, pageable);
    return result.map(this::toDto);
  }

  public ProductReadDto get(Long id) {
    return toDto(repo.findById(id)
      .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Product not found")));
  }

  public ProductReadDto create(ProductCreateDto r) {
    Product p = new Product();
    apply(p, r);
    return toDto(repo.save(p));
  }

  public ProductReadDto update(Long id, ProductCreateDto r) {
    Product p = repo.findById(id)
      .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Product not found"));
    apply(p, r);
    return toDto(repo.save(p));
  }

  public void delete(Long id) {
    if (!repo.existsById(id))
      throw new ApiException(HttpStatus.NOT_FOUND, "Product not found");
    repo.deleteById(id);
  }

  private void apply(Product p, ProductCreateDto r) {
    p.setName(r.getName());
    p.setDescription(r.getDescription());
    p.setPrice(r.getPrice());
    p.setStock(r.getStock());
  }

  private ProductReadDto toDto(Product p) {
    return new ProductReadDto(p.getId(), p.getName(), p.getDescription(), p.getPrice(), p.getStock());
  }
}
