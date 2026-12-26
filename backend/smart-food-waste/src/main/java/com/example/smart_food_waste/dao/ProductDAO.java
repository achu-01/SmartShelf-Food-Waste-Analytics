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
    public boolean hasLinkedRecords(int productId) {

    String sql = """
        SELECT
            (SELECT COUNT(*)
             FROM stock_batches
             WHERE product_id = ?) +
            (SELECT COUNT(*)
             FROM sales s
             JOIN stock_batches b
                 ON s.batch_id = b.batch_id
             WHERE b.product_id = ?) +
            (SELECT COUNT(*)
             FROM waste_records w
             JOIN stock_batches b
                 ON w.batch_id = b.batch_id
             WHERE b.product_id = ?)
        """;

    Integer count = jdbcTemplate.queryForObject(
        sql,
        Integer.class,
        productId,
        productId,
        productId
    );

    return count != null && count > 0;
}
public int deleteProduct(int productId) {

    String sql = "DELETE FROM products WHERE product_id = ?";

    return jdbcTemplate.update(sql, productId);
}
}