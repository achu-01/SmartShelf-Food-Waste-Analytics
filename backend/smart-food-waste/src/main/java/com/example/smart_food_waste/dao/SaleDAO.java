package com.example.smart_food_waste.dao;

import com.example.smart_food_waste.model.Sale;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public class SaleDAO {

    private final JdbcTemplate jdbcTemplate;

    public SaleDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public int addSale(Sale sale) {

        String sql = """
            INSERT INTO sales
            (batch_id, quantity_sold, sale_date)
            VALUES (?, ?, ?)
            """;

        int result = jdbcTemplate.update(
            sql,
            sale.getBatchId(),
            sale.getQuantitySold(),
            sale.getSaleDate()
        );

        // Reduce the remaining quantity
        String updateSql = """
            UPDATE stock_batches
            SET quantity_remaining = quantity_remaining - ?
            WHERE batch_id = ?
            """;

        jdbcTemplate.update(
            updateSql,
            sale.getQuantitySold(),
            sale.getBatchId()
        );

        return result;
    }
    public List<Sale> getAllSales() {

    String sql = "SELECT * FROM sales";

    return jdbcTemplate.query(sql, (rs, rowNum) -> {

        Sale sale = new Sale();

        sale.setSaleId(rs.getInt("sale_id"));
        sale.setBatchId(rs.getInt("batch_id"));
        sale.setQuantitySold(rs.getInt("quantity_sold"));

        sale.setSaleDate(
            rs.getDate("sale_date").toLocalDate()
        );

        return sale;
    });
}
}