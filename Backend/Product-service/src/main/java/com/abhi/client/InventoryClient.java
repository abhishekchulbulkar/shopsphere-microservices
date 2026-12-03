
package com.abhi.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.abhi.dto.InventoryRequest;
import com.abhi.dto.InventoryResponse;

@FeignClient(name = "inventory-service")
public interface InventoryClient {

    @PostMapping("/api/inventory/add")
    InventoryResponse addInventory(
        @RequestBody InventoryRequest inventoryRequest
    );

    @GetMapping("/api/inventory/get/{prodId}")
    InventoryResponse getInventoryByProductId(
        @PathVariable("prodId") Long productId
    );

    @PutMapping("/api/inventory/update/{productId}")
    InventoryResponse updateInventory(
        @PathVariable("productId") Long productId,
        @RequestBody InventoryRequest inventoryRequest
    );
}
