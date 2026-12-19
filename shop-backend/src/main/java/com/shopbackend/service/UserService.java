package com.shopbackend.service;

import com.shopbackend.config.JwtService;
import com.shopbackend.dto.*;
import com.shopbackend.entity.User;
import com.shopbackend.exception.GlobalExceptionHandler.ApiException;
import com.shopbackend.model.Role;
import com.shopbackend.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {
  private final UserRepository users;
  private final PasswordEncoder encoder;
  private final AuthenticationManager authManager;
  private final JwtService jwt;

  public UserService(UserRepository users, PasswordEncoder encoder,
                     AuthenticationManager authManager, JwtService jwt) {
    this.users = users; this.encoder = encoder;
    this.authManager = authManager; this.jwt = jwt;
  }

  public AdminDto register(CustomerDto r) {
    if (users.existsByEmail(r.getEmail()))
      throw new ApiException(HttpStatus.CONFLICT, "Email already registered");
    User u = new User();
    u.setEmail(r.getEmail());
    u.setPassword(encoder.encode(r.getPassword()));
    u.setFullName(r.getFullName());
    u.setRole(Role.CUSTOMER);
    users.save(u);
    return new AdminDto(jwt.generateToken(u.getEmail(), u.getRole().name()),
      u.getEmail(), u.getFullName(), u.getRole().name());
  }

  public AdminDto login(LoginDto r) {
    try {
      authManager.authenticate(new UsernamePasswordAuthenticationToken(r.getEmail(), r.getPassword()));
    } catch (BadCredentialsException ex) {
      throw new ApiException(HttpStatus.UNAUTHORIZED, "Invalid credentials");
    }
    User u = users.findByEmail(r.getEmail())
      .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "User not found"));
    return new AdminDto(jwt.generateToken(u.getEmail(), u.getRole().name()),
      u.getEmail(), u.getFullName(), u.getRole().name());
  }

  public User requireByEmail(String email) {
    return users.findByEmail(email)
      .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "User not found"));
  }
}
