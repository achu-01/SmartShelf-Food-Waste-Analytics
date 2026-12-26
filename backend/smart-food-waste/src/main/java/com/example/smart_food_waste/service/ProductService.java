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
    public String deleteProduct(int productId) {

    if (productDAO.hasLinkedRecords(productId)) {
        return "Cannot delete this product because it has stock, sales, or waste records.";
    }

    int rowsDeleted = productDAO.deleteProduct(productId);

    if (rowsDeleted > 0) {
        return "Product deleted successfully!";
    }

    return "Product not found.";
}
}