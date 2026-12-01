package com.abhi.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.abhi.dto.InventoryRequest;
import com.abhi.entity.Inventory;
import com.abhi.service.InventoryService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/inventory")
public class InventoryController {

	private final InventoryService inventoryService;
	
	public InventoryController(InventoryService inventoryService) 
	{
		this.inventoryService=inventoryService;
	}
	
	//inventoryService
	@PostMapping("/add")
	public ResponseEntity<Inventory> addInventory(@Valid @RequestBody InventoryRequest inventoryRequest )
	{
		
		Inventory inventory = inventoryService.addInventory(inventoryRequest);
		
		return new ResponseEntity<>(inventory,HttpStatus.CREATED);
		
		
	}
	
	//GET ALL INENTORY
	@GetMapping("/getall")
	public ResponseEntity<List<Inventory>> getAllInventory()
	{
		 List<Inventory> allInventory = inventoryService.getAllInventory();
		 
		 return new ResponseEntity<>(allInventory,HttpStatus.OK);
	}
	
	 // GET INVENTORY BY PRODUCT ID
	@GetMapping("/get/{prodId}")
	public ResponseEntity<Inventory> getInventoryByProductId(@PathVariable Long prodId )
	{

        return ResponseEntity.ok(
                inventoryService.getInventoryByProductId(prodId));
		
	}
	
	
	// UPDATE INVENTORY QUANTITY
	@PutMapping("/update/{inventoryId}")
	public ResponseEntity<Inventory> updateInventory(@PathVariable Long inventoryId , @Valid @RequestBody InventoryRequest inventoryRequest  )
	{
	 return	ResponseEntity.ok(inventoryService.updateInventory(inventoryId, inventoryRequest));
		
		
	}
	
	   // CHECK PRODUCT STOCK
	
	@GetMapping("/check/{prodId}")
	public ResponseEntity<Boolean> checkProductAvailability(@PathVariable Long prodId , @RequestParam Integer quantity) //requstParam used for the query parameter
	{
		
		boolean isAvailable = inventoryService.isProductAvailableInStock(prodId, quantity);
		
		return ResponseEntity.ok(isAvailable);
		
	}
	
	
	 // DELETE INVENTORY
	@DeleteMapping("/delete/{inventoryId}")
	public ResponseEntity<String> deleteInventory(@PathVariable Long inventoryId )
	{
		return ResponseEntity.ok(inventoryService.deleteInventory(inventoryId));
		
	}
	
	@PutMapping("/reduce/{prodId}")
	public ResponseEntity<Inventory> reduceStock(@PathVariable Long prodId , @RequestParam Integer quantity)
	{
		
		return ResponseEntity.ok(inventoryService.reduceStock(prodId,quantity));
		
	}
	
	
	
	// RESTORE STOCK AFTER ORDER CANCELLATION
	@PutMapping("/restore/{prodId}")
	public ResponseEntity<Inventory> restoreStock(
	        @PathVariable Long prodId,
	        @RequestParam Integer quantity) {

	    return ResponseEntity.ok(
	            inventoryService.restoreStock(prodId, quantity)
	    );
	}
	
}
