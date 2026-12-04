package com.abhi.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.abhi.entity.Order;

public interface OrderRepository extends JpaRepository<Order, Long> {
	
	Optional<Order> findByIdAndUsername(Long id, String username);
	 List<Order> findByUsername(String username);
	 
	 @Modifying
	 @Query("""
	     UPDATE Order o
	     SET o.status = 'CANCELLED'
	     WHERE o.id = :id
	     AND o.status IN ('CREATED', 'CONFIRMED')
	     """)
	 int cancelOrderIfEligible(@Param("id") Long id);
	 
	 
	 
	 List<Order> findByUsernameOrderByOrderDateDesc(String username);
	 

}