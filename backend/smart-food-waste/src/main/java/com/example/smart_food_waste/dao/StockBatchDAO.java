package com.example.smart_food_waste.dao;

import com.example.smart_food_waste.model.StockBatch;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class StockBatchDAO {

    private final JdbcTemplate jdbcTemplate;

    public StockBatchDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public int addStockBatch(StockBatch batch) {

        String sql = """
            INSERT INTO stock_batches
            (product_id, quantity_received, quantity_remaining,
             unit_price, purchase_date, expiry_date)
            VALUES (?, ?, ?, ?, ?, ?)
            """;

        return jdbcTemplate.update(
            sql,
            batch.getProductId(),
            batch.getQuantityReceived(),
            batch.getQuantityRemaining(),
            batch.getUnitPrice(),
            batch.getPurchaseDate(),
            batch.getExpiryDate()
        );
    }

    public List<StockBatch> getAllStockBatches() {

        String sql = """
            SELECT
                sb.*,
                p.product_name
            FROM stock_batches sb
            JOIN products p
            ON sb.product_id = p.product_id
            """;

        return jdbcTemplate.query(sql, (rs, rowNum) -> {

            StockBatch batch = new StockBatch();

            batch.setBatchId(rs.getInt("batch_id"));
            batch.setProductId(rs.getInt("product_id"));

            batch.setProductName(
                rs.getString("product_name")
            );

            batch.setQuantityReceived(
                rs.getInt("quantity_received")
            );

            batch.setQuantityRemaining(
                rs.getInt("quantity_remaining")
            );

            batch.setUnitPrice(
                rs.getDouble("unit_price")
            );

            batch.setPurchaseDate(
                rs.getDate("purchase_date").toLocalDate()
            );

            batch.setExpiryDate(
                rs.getDate("expiry_date").toLocalDate()
            );

            return batch;
        });
    }

    public List<StockBatch> getExpiringBatches() {

        String sql = """
            SELECT
                sb.*,
                p.product_name
            FROM stock_batches sb
            JOIN products p
            ON sb.product_id = p.product_id
            WHERE sb.expiry_date <= DATE_ADD(CURDATE(), INTERVAL 3 DAY)
            AND sb.quantity_remaining > 0
            """;

        return jdbcTemplate.query(sql, (rs, rowNum) -> {

            StockBatch batch = new StockBatch();

            batch.setBatchId(rs.getInt("batch_id"));
            batch.setProductId(rs.getInt("product_id"));

            batch.setProductName(
                rs.getString("product_name")
            );

            batch.setQuantityReceived(
                rs.getInt("quantity_received")
            );

            batch.setQuantityRemaining(
                rs.getInt("quantity_remaining")
            );

            batch.setUnitPrice(
                rs.getDouble("unit_price")
            );

            batch.setPurchaseDate(
                rs.getDate("purchase_date").toLocalDate()
            );

            batch.setExpiryDate(
                rs.getDate("expiry_date").toLocalDate()
            );

            return batch;
        });
    }
}