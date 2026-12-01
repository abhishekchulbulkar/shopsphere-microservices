
package com.abhi.service;

import java.io.IOException;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.abhi.entity.Product;
import com.abhi.exception.ProductNotFoundException;
import com.abhi.repository.ProductRepository;

@Service
public class ProductImageService {

    private final CloudinaryService cloudinaryService;
    private final ProductRepository productRepository;

    public ProductImageService(
            CloudinaryService cloudinaryService,
            ProductRepository productRepository) {

        this.cloudinaryService = cloudinaryService;
        this.productRepository = productRepository;
    }

    public Product uploadProductImage(
            Long productId,
            MultipartFile file) throws IOException {

        Product product = productRepository.findById(productId)
                .orElseThrow(() ->
                    new ProductNotFoundException(
                        "Product not found with id: " + productId
                    ));

        Map uploadResult = cloudinaryService.uploadImage(file);

        product.setImageUrl((String) uploadResult.get("secure_url"));
        product.setImagePublicId((String) uploadResult.get("public_id"));

        return productRepository.save(product);
    }

    // Delete product image and product record
    public void deleteProduct(Long productId) throws IOException {

        Product product = productRepository.findById(productId)
                .orElseThrow(() ->
                    new ProductNotFoundException(
                        "Product not found with id: " + productId
                    ));

        // Step 1: Delete Cloudinary image if it exists.
        String publicId = product.getImagePublicId();

        if (publicId != null && !publicId.isBlank()) {

            Map deleteResult = cloudinaryService.deleteImage(publicId);

            Object result = deleteResult.get("result");

            if (!"ok".equals(result) && !"not found".equals(result)) {
                throw new IOException(
                    "Unable to delete product image from Cloudinary."
                );
            }
        }

        // Step 2: Delete product from Oracle.
        productRepository.delete(product);
    }
}
