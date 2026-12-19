package com.shopbackend.config;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.Map;

@Service
public class JwtService {
  private final SecretKey key;
  private final long expirationMs;

  public JwtService(@Value("${app.jwt.secret}") String secret,
                    @Value("${app.jwt.expiration-ms}") long expirationMs) {
    this.key = Keys.hmacShaKeyFor(secret.getBytes());
    this.expirationMs = expirationMs;
  }

  public String generateToken(String email, String role) {
    Date now = new Date();
    return Jwts.builder()
      .setSubject(email)
      .addClaims(Map.of("role", role))
      .setIssuedAt(now)
      .setExpiration(new Date(now.getTime() + expirationMs))
      .signWith(key, SignatureAlgorithm.HS256)
      .compact();
  }

  public String extractEmail(String token) { return parse(token).getSubject(); }

  public boolean isValid(String token) {
    try { return parse(token).getExpiration().after(new Date()); }
    catch (Exception e) { return false; }
  }

  private Claims parse(String token) {
    return Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token).getBody();
  }
}
