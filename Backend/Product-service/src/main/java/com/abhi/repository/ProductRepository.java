//step 2 crate repository
package com.abhi.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.abhi.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {

}


/*
 * This will give the the without writing sql query to talk with database using save , findAll findById() 
 * and we can perform a product curd operation  
 * 
 * */
 