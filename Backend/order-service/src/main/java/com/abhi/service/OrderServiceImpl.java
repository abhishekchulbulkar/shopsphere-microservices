package com.abhi.service;
import com.abhi.exception.InvalidOrderStatusException;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import com.abhi.exception.OrderCancellationException;


import java.util.List;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.stereotype.Service;

import com.abhi.client.InventoryClient;
import com.abhi.client.ProductClient;
import com.abhi.dto.OrderRequest;
import com.abhi.dto.ProductResponse;
import com.abhi.entity.Order;
import com.abhi.exception.OrderNotFoundException;
import com.abhi.exception.ProductOutOfStockException;
import com.abhi.repository.OrderRepository;

import io.github.resilience4j.bulkhead.annotation.Bulkhead;
import io.github.resilience4j.ratelimiter.annotation.RateLimiter;

@Service
@RateLimiter(name = "orderRateLimiter")
@Bulkhead(name = "orderBulkhead")
public class OrderServiceImpl implements OrderService {

	
	private final OrderRepository repo;
	private final InventoryClient inventoryClient; //here inventory client injection to for comminicate the inventory
	private final ProductClient productClient ; //check the product is really exit
	private final InventoryRetryService inventoryRetryService;
	
	
	public OrderServiceImpl(OrderRepository repo, 
							InventoryClient inventoryClient,
							ProductClient productClient,
							InventoryRetryService inventoryRetryService)  // cosntructor injection
	{
		this.repo=repo;
		this.inventoryClient=inventoryClient;
		this.productClient=productClient;
		this.inventoryRetryService=inventoryRetryService;
	}
	
		//add order 


@Override
public Order createOrder(OrderRequest orderRequest) {

    // 1. Validate payment method
    if (!"COD".equalsIgnoreCase(orderRequest.getPaymentMethod())) {
        throw new IllegalArgumentException(
                "Currently only Cash on Delivery is available"
        );
    }

    // 2. Fetch product details
    ProductResponse product =
            productClient.getProductById(orderRequest.getProductId());

    // 3. Check inventory availability
    Boolean available = inventoryRetryService.checkStock(
            orderRequest.getProductId(),
            orderRequest.getQuantity()
    );

    if (Boolean.FALSE.equals(available)) {
        throw new ProductOutOfStockException(
                "Product is not available in stock"
        );
    }

    // 4. Calculate actual price using backend product price
    BigDecimal totalPrice = product.getPrice()
            .multiply(BigDecimal.valueOf(orderRequest.getQuantity()));

    // 5. Reduce inventory
    inventoryClient.reduceStock(
            orderRequest.getProductId(),
            orderRequest.getQuantity()
    );

    // 6. Get authenticated customer
    Authentication authentication =
            SecurityContextHolder.getContext().getAuthentication();

    String username = authentication.getName();

    // 7. Create order
    Order order = new Order();

    order.setUsername(username);
    order.setProductId(orderRequest.getProductId());
    order.setQuantity(orderRequest.getQuantity());
    order.setTotalPrice(totalPrice);

    // Delivery details
    order.setFullName(orderRequest.getFullName());
    order.setPhone(orderRequest.getPhone());
    order.setAddressLine(orderRequest.getAddressLine());
    order.setCity(orderRequest.getCity());
    order.setState(orderRequest.getState());
    order.setPincode(orderRequest.getPincode());

    // Payment details
    order.setPaymentMethod("COD");
    order.setPaymentStatus("PENDING");

    order.setStatus("CREATED");
    order.setOrderDate(LocalDateTime.now());

    return repo.save(order);
}


	
	//get all order
@Override
public List<Order> getAllOrders() {

    Authentication authentication =
            SecurityContextHolder.getContext().getAuthentication();

    String username = authentication.getName();

    boolean isAdmin = authentication.getAuthorities()
            .stream()
            .anyMatch(authority ->
                    authority.getAuthority().equals("ROLE_ADMIN"));

    if (isAdmin) {
        return repo.findAll(
                org.springframework.data.domain.Sort
                        .by(org.springframework.data.domain.Sort.Direction.DESC,
                                "orderDate")
        );
    }

    return repo.findByUsernameOrderByOrderDateDesc(username);
}

	//get order by id 
	@Override
	public Order getOrderById(Long id) {

	    // Get authenticated username from JWT
	    Authentication authentication =
	            SecurityContextHolder.getContext().getAuthentication();

	    String username = authentication.getName();

	    // ADMIN can access any order
	    boolean isAdmin = authentication.getAuthorities()
	            .stream()
	            .anyMatch(authority ->
	                    authority.getAuthority().equals("ROLE_ADMIN"));

	    if (isAdmin) {
	        return repo.findById(id)
	                .orElseThrow(() ->
	                        new OrderNotFoundException(
	                                "Order not found with id: " + id
	                        ));
	    }

	    // USER can access only their own order
	    return repo.findByIdAndUsername(id, username)
	            .orElseThrow(() ->
	                    new OrderNotFoundException(
	                            "Order not found with id: " + id
	                    ));
	}


@Override
public Order updateOrderStatus(Long id, String status) {

    Order order = repo.findById(id)
            .orElseThrow(() ->
                    new OrderNotFoundException(
                            "Order not found with id: " + id
                    ));

    if (status == null || status.isBlank()) {
        throw new IllegalArgumentException(
                "Order status cannot be empty"
        );
    }

    String currentStatus = order.getStatus();
    String newStatus = status.trim().toUpperCase();

    boolean isValidTransition = switch (currentStatus.toUpperCase()) {
        case "CREATED" ->
                newStatus.equals("CONFIRMED")
                || newStatus.equals("CANCELLED");

        case "CONFIRMED" ->
                newStatus.equals("SHIPPED")
                || newStatus.equals("CANCELLED");	

        case "SHIPPED" ->
                newStatus.equals("DELIVERED");

        default -> false;
    };

    if (!isValidTransition) {
        throw new InvalidOrderStatusException(
            "Invalid order status transition from "
            + currentStatus + " to " + newStatus
        );
    }

    order.setStatus(newStatus);

    return repo.save(order);
}

	//cancle the order




@Override
@Transactional
public Order cancelOrder(Long id) {

    // 1. Verify order ownership
    Order order = getOrderById(id);

    // 2. Atomically change status only if eligible
    int updated = repo.cancelOrderIfEligible(id);

    if (updated == 0) {
    	throw new OrderCancellationException(
    		    "Order cannot be cancelled because it is already cancelled, shipped, or delivered."
    		);
    }

    // 3. Restore inventory only after successful cancellation
    inventoryClient.restoreStock(
            order.getProductId(),
            order.getQuantity()
    );

    // 4. Return updated order
    return repo.findById(id)
            .orElseThrow(() ->
                    new OrderNotFoundException(
                            "Order not found with id: " + id
                    ));
}

	

}
