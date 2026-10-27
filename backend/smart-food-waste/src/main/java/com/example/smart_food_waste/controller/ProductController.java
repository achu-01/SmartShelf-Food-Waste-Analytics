package com.example.smart_food_waste.controller;

import com.example.smart_food_waste.model.Product;
import com.example.smart_food_waste.service.ProductService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.List;

@RestController
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping("/products")
    public List<Product> getProducts() {
        return productService.getAllProducts();
    }

    @PostMapping("/products")
    public String addProduct(@RequestBody Product product) {

        productService.addProduct(product);

        return "Product added successfully!";
}
}