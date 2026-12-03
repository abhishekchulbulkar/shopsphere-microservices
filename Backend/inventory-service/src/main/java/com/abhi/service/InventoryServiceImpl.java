//stage 2 step 5  bussiness logic to implement in inventoryservice
package com.abhi.service;

import java.util.List;


import org.springframework.stereotype.Service;

import com.abhi.dto.InventoryRequest;
import com.abhi.entity.Inventory;
import com.abhi.exception.InventoryNotFoundException;
import com.abhi.repository.InventoryRepository;

@Service
public class InventoryServiceImpl implements InventoryService {
	
	private final InventoryRepository repo;
	
	//construtor injection because it provide the immutibility
	public InventoryServiceImpl(InventoryRepository repo) 															
	{
		this.repo=repo;
	}


@Override
public Inventory addInventory(InventoryRequest inventoryRequest) {

    if (repo.findByProductId(inventoryRequest.getProductId()).isPresent()) {
        throw new IllegalArgumentException(
            "Inventory already exists for product ID: "
            + inventoryRequest.getProductId()
        );
    }

    Inventory inventory = new Inventory();
    inventory.setProductId(inventoryRequest.getProductId());
    inventory.setQuantity(inventoryRequest.getQuantity());

    return repo.save(inventory);
}

	

	@Override  //list of all inventory
	public List<Inventory> getAllInventory() {
		
		List<Inventory> inventories = repo.findAll();
		
		return inventories;
	}
	

	@Override  //getOneInventory based on product Id 
	public Inventory getInventoryByProductId(Long productId) {
			
		
				Inventory get = repo.findByProductId(productId)
					.orElseThrow(()->new InventoryNotFoundException("Inventory not found for product id:  "+ productId));
		
		return get;
	}

@Override
public Inventory updateInventory(Long productId, InventoryRequest inventoryRequest) {

    Inventory inventory = getInventoryByProductId(productId);
    inventory.setQuantity(inventoryRequest.getQuantity());

    return repo.save(inventory);
}


	
	@Override // delete the date based on the ProductId
	public String deleteInventory(Long productId) {
		
		Inventory inventery = getInventoryByProductId(productId);
		repo.delete(inventery);
		
		return "Data deleted succefully";
	}

	@Override //product check in inventory available or not 
	public boolean isProductAvailableInStock(Long productId, Integer quantity) {


	    return repo.findByProductId(productId)
	            .map(inventory -> inventory.getQuantity() >= quantity)
	            .orElse(false);
	
	}

	@Override //here reduce the quantity after buy
	public Inventory reduceStock(Long productId, Integer quantity) {
		
		Inventory inventory = repo.findByProductId(productId)
				.orElseThrow(()-> new InventoryNotFoundException("Inventory not found for product id:  "+ productId));
		
	if(inventory.getQuantity()< quantity) 
	{
		throw new RuntimeException("Insufficient stock");
	}
	
	
		inventory.setQuantity(inventory.getQuantity()-quantity);
	
		return repo.save(inventory);
	}
	

@Override
public Inventory restoreStock(Long productId, Integer quantity) {

    Inventory inventory = repo.findByProductId(productId)
            .orElseThrow(() ->
                    new InventoryNotFoundException(
                            "Inventory not found for product id: " + productId
                    ));

    if (quantity == null || quantity <= 0) {
        throw new IllegalArgumentException(
                "Restore quantity must be greater than zero"
        );
    }

    inventory.setQuantity(inventory.getQuantity() + quantity);

    return repo.save(inventory);
}


}
