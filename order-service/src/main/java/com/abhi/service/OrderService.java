package com.abhi.service;

import java.util.List;

import com.abhi.dto.OrderRequest;
import com.abhi.entity.Order;

public interface OrderService {
	 // Create Order
    Order createOrder(OrderRequest orderRequest);

    // Get All Orders
    List<Order> getAllOrders();

    // Get Order By ID
    Order getOrderById(Long id);

    // Update Order Status
    Order updateOrderStatus(Long id, String status);

    // Cancel Order
    Order cancelOrder(Long id);

}
