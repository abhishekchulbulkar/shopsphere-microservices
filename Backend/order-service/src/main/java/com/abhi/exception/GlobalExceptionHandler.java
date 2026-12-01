package com.abhi.exception;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import io.github.resilience4j.bulkhead.BulkheadFullException;
import io.github.resilience4j.ratelimiter.RequestNotPermitted;
import feign.FeignException;
@RestControllerAdvice
public class GlobalExceptionHandler {

    // Validation Exception
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> handleValidationException(
            MethodArgumentNotValidException ex) {

        Map<String, String> errors = new HashMap<>();

        ex.getBindingResult()
                .getFieldErrors()
                .forEach(error ->
                        errors.put(
                                error.getField(),
                                error.getDefaultMessage()
                        )
                );

        return new ResponseEntity<>(
                errors,
                HttpStatus.BAD_REQUEST
        );
    }


    // Order Not Found Exception
    @ExceptionHandler(OrderNotFoundException.class)
    public ResponseEntity<Map<String, String>> handleOrderNotFoundException(
            OrderNotFoundException ex) {

        Map<String, String> error = new HashMap<>();

        error.put("message", ex.getMessage());

        return new ResponseEntity<>(
                error,
                HttpStatus.NOT_FOUND
        );
    }
    
    
    @ExceptionHandler(ProductOutOfStockException.class)
    public ResponseEntity<Map<String, String>> handleProductOutOfStockException(
            ProductOutOfStockException ex) {

        Map<String, String> error = new HashMap<>();

        error.put("message", ex.getMessage());

        return new ResponseEntity<>(
                error,
                HttpStatus.BAD_REQUEST
        );
    }
    

@ExceptionHandler(RequestNotPermitted.class)
public ResponseEntity<?> handleRateLimitException(
        RequestNotPermitted ex) {

    return ResponseEntity
            .status(HttpStatus.TOO_MANY_REQUESTS)
            .body(Map.of(
                    "message",
                    "Too many requests. Please try again later."
            ));
}



@ExceptionHandler(BulkheadFullException.class)
public ResponseEntity<?> handleBulkheadException(BulkheadFullException ex) {

    return ResponseEntity
            .status(HttpStatus.TOO_MANY_REQUESTS)
            .body(Map.of(
                "message",
                "Too many concurrent requests. Please try again later."
            ));
}


@ExceptionHandler(OrderCancellationException.class)
public ResponseEntity<Map<String, Object>> handleOrderCancellation(
        OrderCancellationException ex) {

    Map<String, Object> response = Map.of(
            "timestamp", LocalDateTime.now(),
            "status", 409,
            "error", "Conflict",
            "message", ex.getMessage()
    );

    return ResponseEntity
            .status(HttpStatus.CONFLICT)
            .body(response);
}


@ExceptionHandler(InvalidOrderStatusException.class)
public ResponseEntity<Map<String, Object>> handleInvalidOrderStatus(
        InvalidOrderStatusException ex) {

    Map<String, Object> response = Map.of(
            "timestamp", LocalDateTime.now(),
            "status", 409,
            "error", "Conflict",
            "message", ex.getMessage()
    );

    return ResponseEntity
            .status(HttpStatus.CONFLICT)
            .body(response);
}

@ExceptionHandler(FeignException.NotFound.class)
public ResponseEntity<Map<String, Object>> handleFeignNotFound(
        FeignException.NotFound ex) {

    Map<String, Object> response = Map.of(
            "timestamp", LocalDateTime.now(),
            "status", 404,
            "error", "Not Found",
            "message", "Requested product was not found"
    );

    return ResponseEntity
            .status(HttpStatus.NOT_FOUND)
            .body(response);
}


@ExceptionHandler(InventoryServiceUnavailableException.class)
public ResponseEntity<Map<String, Object>> handleInventoryUnavailable(
        InventoryServiceUnavailableException ex) {

    Map<String, Object> response = Map.of(
            "timestamp", LocalDateTime.now(),
            "status", 503,
            "error", "Service Unavailable",
            "message", ex.getMessage()
    );

    return ResponseEntity
            .status(HttpStatus.SERVICE_UNAVAILABLE)
            .body(response);
}
}