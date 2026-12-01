// step 5  a servicer  logic
package com.abhi.service;
import java.io.IOException;
import java.util.Map;

import org.springframework.web.multipart.MultipartFile;
import java.util.List;


import org.springframework.stereotype.Service;

import com.abhi.dto.ProductRequest;
import com.abhi.entity.Product;
import com.abhi.exception.ProductNotFoundException;
import com.abhi.repository.ProductRepository;
@Service
public class ProductServiceImpl implements ProductService {
	
   private final  ProductRepository repository;
   
   public ProductServiceImpl(ProductRepository repository) 
   {
	   this.repository=repository;
   }

	@Override
	public Product createProduct(ProductRequest productRequest) {  //added a product
		
		Product prod = new Product();      
		
		prod.setName(productRequest.getName());
		prod.setDescription(productRequest.getDescription());
		prod.setPrice(productRequest.getPrice());
		prod.setQuantity(productRequest.getQuantity());
		
		
		return repository.save(prod);
	}
	
	

	@Override
	public List<Product> getAllproduct() {
		
		return repository.findAll();             //all product details  findAll and return
	}

	
	
	@Override
	public Product getProductById(Long id) {   // product get by id
		
		return repository.findById(id)
		      . orElseThrow(() ->  new ProductNotFoundException(("Product not found with id: " + id)));
	}
	
	
	
	
	

	@Override 
	public Product updateProduct(Long id, ProductRequest productRequest) { //update the record based on the id 
		

	    Product update = repository.findById(id)
	            .orElseThrow(() -> new ProductNotFoundException("product not found with id "+id));
	    
	    update.setName(productRequest.getName());
	    update.setDescription(productRequest.getDescription());
	    update.setPrice(productRequest.getPrice());
	    update.setQuantity(productRequest.getQuantity());

	    
	    		
		return repository.save(update);
	}
	
	
	

	@Override
	public void deleteProduct(Long id) {   //delete the product by id 
		if(!repository.existsById(id)) 
		{
			throw new ProductNotFoundException(("Product not found with id: " + id));
		}
		
		repository.deleteById(id);
	}

}






/*
 * 
 * We use final because the repository dependency should not change.

        Then Spring injects it through the constructor:  this is called constrictor injection
        	because no one can modify 
 * 
 * 
 * 
 * */








