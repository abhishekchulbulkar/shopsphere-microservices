package com.abhi.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;

@FeignClient(
    name = "inventory-service",
    fallbackFactory = InventoryClientFallbackFactory.class
)
public interface InventoryClient {

    @GetMapping("/api/inventory/check/{productId}")
    Boolean checkStock(
            @PathVariable Long productId,
            @RequestParam Integer quantity
    );

    @PutMapping("/api/inventory/reduce/{prodId}")
    void reduceStock(
            @PathVariable Long prodId,
            @RequestParam Integer quantity
    );
    
    
    @PutMapping("/api/inventory/restore/{prodId}")
    void restoreStock(
            @PathVariable("prodId") Long prodId,
            @RequestParam("quantity") Integer quantity
    );
    
    
}
//here client will communicate through the orders service to inventiry service it will 
//check in the inventory is stock is avilable which is avilable service method inside the inventory service
//or not of avialable it will return true and
//communication it will happend with the help of feignCleint



//This client allows Order Service to communicate with Inventory Service.
//It calls the Inventory API to check whether the requested product
//has enough stock before creating an order.
