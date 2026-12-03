//step 6  controller receved the http request through the  postman and fontend 
package com.abhi.controller;
import java.io.IOException;

import org.springframework.http.MediaType;
import org.springframework.web.multipart.MultipartFile;

import com.abhi.service.ProductImageService;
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
import org.springframework.web.bind.annotation.RequestParam;
@RestController
@RequestMapping("/api/products")
public class ProductController {
		
	
	
	private final ProductService prodService;
	private final ProductImageService productImageService;
	
	public ProductController(
	        ProductService prodService,
	        ProductImageService productImageService) {

	    this.prodService = prodService;
	    this.productImageService = productImageService;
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
	public ResponseEntity<Void> deleteProduct(
	        @PathVariable Long id) throws IOException {

	    productImageService.deleteProduct(id);

	    return ResponseEntity.noContent().build();
	}
    
    
    @PostMapping(
    	    value = "/{id}/image",
    	    consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    	)
    	public ResponseEntity<Product> uploadProductImage(
    	        @PathVariable Long id,
    	        @RequestParam("file") MultipartFile file) throws IOException {

    	    Product updatedProduct =
    	            productImageService.uploadProductImage(id, file);

    	    return ResponseEntity.ok(updatedProduct);
    	}
	
    
    @GetMapping("/category/{category}")
    public ResponseEntity<List<Product>> getProductsByCategory(
            @PathVariable String category) {

        return ResponseEntity.ok(
                prodService.getProductsByCategory(category)
        );
    }
}
