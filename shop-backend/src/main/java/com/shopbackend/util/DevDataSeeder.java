package com.shopbackend.util;

import com.shopbackend.entity.*;
import com.shopbackend.model.Role;
import com.shopbackend.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
@Profile("dev")
public class DevDataSeeder implements CommandLineRunner {
  private final UserRepository users;
  private final ProductRepository products;
  private final PasswordEncoder encoder;

  public DevDataSeeder(UserRepository users, ProductRepository products, PasswordEncoder encoder) {
    this.users = users; this.products = products; this.encoder = encoder;
  }

  @Override
  public void run(String... args) {
    if (!users.existsByEmail("admin@shop.com")) {
      User admin = new User();
      admin.setEmail("admin@shop.com");
      admin.setPassword(encoder.encode("admin123"));
      admin.setFullName("Admin");
      admin.setRole(Role.ADMIN);
      users.save(admin);
    }
    if (products.count() == 0) {
      Product p1 = new Product(); p1.setName("Wireless Headphones"); p1.setDescription("Over-ear, noise cancelling"); p1.setPrice(new BigDecimal("129.99")); p1.setStock(25);
      Product p2 = new Product(); p2.setName("Mechanical Keyboard"); p2.setDescription("RGB, brown switches"); p2.setPrice(new BigDecimal("89.50")); p2.setStock(40);
      Product p3 = new Product(); p3.setName("USB-C Hub"); p3.setDescription("7-in-1 adapter"); p3.setPrice(new BigDecimal("39.00")); p3.setStock(60);
      products.save(p1); products.save(p2); products.save(p3);
    }
  }
}
