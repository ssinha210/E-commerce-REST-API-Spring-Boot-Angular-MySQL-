package com.shopbackend.controller;

import com.shopbackend.dto.*;
import com.shopbackend.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/products")
public class ProductController {
  private final ProductService service;
  public ProductController(ProductService service) { this.service = service; }

  @GetMapping
  public Page<ProductReadDto> list(@RequestParam(required = false) String q,
                                   @RequestParam(defaultValue = "0") int page,
                                   @RequestParam(defaultValue = "10") int size) {
    return service.list(q, page, size);
  }

  @GetMapping("/{id}")
  public ProductReadDto get(@PathVariable Long id) { return service.get(id); }

  @PostMapping
  @PreAuthorize("hasRole('ADMIN')")
  public ProductReadDto create(@Valid @RequestBody ProductCreateDto req) { return service.create(req); }

  @PutMapping("/{id}")
  @PreAuthorize("hasRole('ADMIN')")
  public ProductReadDto update(@PathVariable Long id, @Valid @RequestBody ProductCreateDto req) {
    return service.update(id, req);
  }

  @DeleteMapping("/{id}")
  @PreAuthorize("hasRole('ADMIN')")
  public void delete(@PathVariable Long id) { service.delete(id); }
}
