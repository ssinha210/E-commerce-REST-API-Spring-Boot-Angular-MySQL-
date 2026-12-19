package com.shopbackend.exception;

import org.springframework.http.*;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.*;

@RestControllerAdvice
public class GlobalExceptionHandler {

  public static class ApiException extends RuntimeException {
    private final HttpStatus status;
    public ApiException(HttpStatus status, String message) { super(message); this.status = status; }
    public HttpStatus getStatus() { return status; }
  }

  public record ErrorResponse(Instant timestamp, int status, String error, String message, Map<String, String> fieldErrors) {}

  @ExceptionHandler(ApiException.class)
  public ResponseEntity<ErrorResponse> api(ApiException ex) {
    return ResponseEntity.status(ex.getStatus())
      .body(new ErrorResponse(Instant.now(), ex.getStatus().value(),
        ex.getStatus().getReasonPhrase(), ex.getMessage(), null));
  }

  @ExceptionHandler(MethodArgumentNotValidException.class)
  public ResponseEntity<ErrorResponse> validation(MethodArgumentNotValidException ex) {
    Map<String, String> fields = new HashMap<>();
    ex.getBindingResult().getFieldErrors().forEach(fe -> fields.put(fe.getField(), fe.getDefaultMessage()));
    return ResponseEntity.badRequest()
      .body(new ErrorResponse(Instant.now(), 400, "Bad Request", "Validation failed", fields));
  }

  @ExceptionHandler(AccessDeniedException.class)
  public ResponseEntity<ErrorResponse> access(AccessDeniedException ex) {
    return ResponseEntity.status(403)
      .body(new ErrorResponse(Instant.now(), 403, "Forbidden", "You do not have permission", null));
  }

  @ExceptionHandler(AuthenticationException.class)
  public ResponseEntity<ErrorResponse> auth(AuthenticationException ex) {
    return ResponseEntity.status(401)
      .body(new ErrorResponse(Instant.now(), 401, "Unauthorized", ex.getMessage(), null));
  }

  @ExceptionHandler(Exception.class)
  public ResponseEntity<ErrorResponse> other(Exception ex) {
    return ResponseEntity.status(500)
      .body(new ErrorResponse(Instant.now(), 500, "Internal Server Error", ex.getMessage(), null));
  }
}
