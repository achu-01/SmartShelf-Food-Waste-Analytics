package com.example.smart_food_waste.dao;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.example.smart_food_waste.model.Product;

import java.util.List;

@Repository
public class ProductDAO {

    private final JdbcTemplate jdbcTemplate;

    public ProductDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public List<Product> getAllProducts() {

        String sql = "SELECT * FROM products";

        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            Product product = new Product();

            product.setProductId(rs.getInt("product_id"));
            product.setProductName(rs.getString("product_name"));
            product.setCategory(rs.getString("category"));

            return product;
        });
    }

    public int addProduct(Product product) {

        String sql = "INSERT INTO products (product_name, category) VALUES (?, ?)";

        return jdbcTemplate.update(
            sql,
            product.getProductName(),
            product.getCategory()
        );
    }
}