package com.abhi.service;



import java.io.IOException;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.abhi.config.CloudinaryConfig;
import com.cloudinary.Cloudinary;

@Service
public class CloudinaryService {

    private final Cloudinary cloudinary;

    public CloudinaryService(Cloudinary cloudinary) {
        this.cloudinary = cloudinary;
    }

    public Map uploadImage(MultipartFile file) throws IOException {

        return cloudinary.uploader().upload(
            file.getBytes(),
            Map.of(
                "folder", "shopsphere/products",
                "resource_type", "image"
            )
        );
    }

    public Map deleteImage(String publicId) throws IOException {

        return cloudinary.uploader().destroy(
            publicId,
            Map.of("resource_type", "image")
        );
    }
}
