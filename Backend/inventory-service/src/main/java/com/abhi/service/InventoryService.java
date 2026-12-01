//stage 2 step 4 to service class
package com.abhi.service;
import java.util.List;
import com.abhi.dto.InventoryRequest;
import com.abhi.entity.Inventory;

public interface InventoryService {
	
	//here added the inventory
   Inventory addInventory(InventoryRequest inventoryRequest);
   
   //get all inventory
   List<Inventory> getAllInventory();
   
   //get inventory by product id 
   Inventory getInventoryByProductId(Long ProductId);
   
   //update inventory 
   Inventory updateInventory(Long ProductId , InventoryRequest inventoryRequest);
   
   //check product is available or not 
   boolean isProductAvailableInStock(Long productId, Integer quantity );
   
   //delete inventory 
   String deleteInventory(Long ProductId);
   
   //it reduce the quantity after the customer buy 
   Inventory reduceStock(Long productId , Integer quantity);
   	
   Inventory restoreStock(Long productId, Integer quantity);

}

/*
 * here isproductavailableinStock will check costome want this product with the
 *   id and quantity so it will check the that same product id and that quantity is available
 *   or not if available then it return order receved  and if not reject the order
 * 
 * 
 * */
