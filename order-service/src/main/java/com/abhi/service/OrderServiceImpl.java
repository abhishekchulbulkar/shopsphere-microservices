package com.abhi.service;

import java.time.LocalDateTime;
import java.util.List;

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
		
		
		//chek order product is exist or not 
		
		ProductResponse product = 
					productClient.getProductById(orderRequest.getProductId());
		
	//1	-----------------------------------------------------
		//here with the help of this communicate and return stock boolean from Inventory API
		Boolean available  = inventoryRetryService.checkStock(
				orderRequest.getProductId(), 
				orderRequest.getQuantity()
		);
		
		if(Boolean.FALSE.equals(available )) 
		{
			throw new ProductOutOfStockException(
					"Product is not available in stock"
					);
		}
		
	//--------------------------------------------------------
		//reduce the quantity which customer buy the product
		
		inventoryClient.reduceStock(orderRequest.getProductId(), 
				                     orderRequest.getQuantity()
				                     
				);
		
		
//---------------------------------------------------------		
		Order order = new Order();
		
		order.setProductId(orderRequest.getProductId());
		order.setQuantity(orderRequest.getQuantity());
		order.setTotalPrice(orderRequest.getTotalPrice());
		order.setStatus("CREATED");
		order.setOrderDate(LocalDateTime.now());
		
		return repo.save(order);
	}

	
	//get all order
	@Override
	public List<Order> getAllOrders() {
	
		return repo.findAll();
	}

	//get order by id 
	@Override
	public Order getOrderById(Long id) {
		
		   Order get = repo.findById(id)
		   			.orElseThrow(()-> new OrderNotFoundException("Order not found with id:"+ id));
		return get;
	}

	
	//update the status of order
	@Override
	public Order updateOrderStatus(Long id, String status) {
				
				Order order = getOrderById(id);
				
				order.setStatus(status);
		
		return repo.save(order);
	}

	//cancle the order
	@Override
	public Order cancelOrder(Long id) {
		
		Order order = getOrderById(id);
		
		
		order.setStatus("CANCLED");
		return repo.save(order);
	}
	
	
	

}
