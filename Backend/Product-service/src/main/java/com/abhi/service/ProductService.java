//step 4 product service to store the bussiness logic
package com.abhi.service;

import java.util.List;

import com.abhi.dto.ProductRequest;
import com.abhi.entity.Product;

public interface ProductService {
	
 Product createProduct(ProductRequest productRequest); 
 
 List<Product> getAllproduct();
 
 Product getProductById(Long id);
 
 Product updateProduct(Long id , ProductRequest productRequest);
 
 void deleteProduct(Long id );
 List<Product> getProductsByCategory(String category);
		

}
