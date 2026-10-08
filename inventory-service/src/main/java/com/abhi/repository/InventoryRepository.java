//stage 2 step 3 to communicate with database with predefined query
package com.abhi.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.abhi.entity.Inventory;

import java.util.Optional;


public interface InventoryRepository  extends JpaRepository<Inventory, Long>{
	
	 Optional<Inventory> findByProductId(Long productId);

}
