package com.shopbackend.controller;

import com.shopbackend.dto.*;
import com.shopbackend.service.UserService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
  private final UserService userService;
  public AuthController(UserService userService) { this.userService = userService; }

  @PostMapping("/register")
  public AdminDto register(@Valid @RequestBody CustomerDto req) {
    return userService.register(req);
  }

  @PostMapping("/login")
  public AdminDto login(@Valid @RequestBody LoginDto req) {
    return userService.login(req);
  }
}
