//step 6  controller receved the http request through the  postman and fontend 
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
import org.springframework.web.bind.annotation.RestController;

import com.abhi.dto.ProductRequest;
import com.abhi.entity.Product;
import com.abhi.service.ProductService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/products")
public class ProductController {
		
	
	
	private final ProductService prodService;
	
	public ProductController(ProductService prodService) 
	{
			this.prodService=prodService;
	}
	
	@PostMapping("/create")
	public ResponseEntity<Product> createProduct(@Valid @RequestBody ProductRequest productRequest)
	{
		Product product = prodService.createProduct(productRequest);
		
		return new ResponseEntity<>(product,HttpStatus.CREATED);
	}
	
	
	@GetMapping("/getall")
	public ResponseEntity<List<Product>> getAllProduct()
	{
		return ResponseEntity.ok(prodService.getAllproduct());
	}
	
	@GetMapping("/get/{id}")
	public ResponseEntity<Product> getProductById(@PathVariable Long id)
	{
			return ResponseEntity.ok(prodService.getProductById(id));
		
	}
	
	@PutMapping("/update/{id}")
	public ResponseEntity<Product> 	updateProduct(
				@PathVariable Long id , @Valid @RequestBody ProductRequest productRequest)
	{
		return ResponseEntity.ok(prodService.updateProduct(id, productRequest));
		
	}
	
    @DeleteMapping("/delete/{id}")
	public ResponseEntity<Product> deleteProduct(@PathVariable Long id)
	{
		
		
    	prodService.deleteProduct(id);

        return ResponseEntity.noContent().build();
		
	}
	
}
