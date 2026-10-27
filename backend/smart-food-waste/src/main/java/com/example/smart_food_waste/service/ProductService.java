package com.example.smart_food_waste.service;

import com.example.smart_food_waste.dao.ProductDAO;
import com.example.smart_food_waste.model.Product;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    private final ProductDAO productDAO;

    public ProductService(ProductDAO productDAO) {
        this.productDAO = productDAO;
    }

    public List<Product> getAllProducts() {
        return productDAO.getAllProducts();
    }

    public int addProduct(Product product) {
        return productDAO.addProduct(product);
    }
}