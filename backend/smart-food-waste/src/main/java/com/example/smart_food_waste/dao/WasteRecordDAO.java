package com.example.smart_food_waste.dao;

import com.example.smart_food_waste.model.WasteRecord;

import java.util.List;
import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class WasteRecordDAO {

    private final JdbcTemplate jdbcTemplate;

    public WasteRecordDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public int addWaste(WasteRecord waste) {

    String sql = """
        INSERT INTO waste_records
        (batch_id, quantity_wasted, reason, waste_date, wasted_amount)
        VALUES (?, ?, ?, ?, ?)
        """;

    int result = jdbcTemplate.update(
        sql,
        waste.getBatchId(),
        waste.getQuantityWasted(),
        waste.getReason(),
        waste.getWasteDate(),
        waste.getWastedAmount()
    );

    String updateSql = """
        UPDATE stock_batches
        SET quantity_remaining = quantity_remaining - ?
        WHERE batch_id = ?
        """;

    jdbcTemplate.update(
        updateSql,
        waste.getQuantityWasted(),
        waste.getBatchId()
    );

    return result;
}
    public Double getTotalWastedAmount() {

    String sql = """
        SELECT COALESCE(SUM(wasted_amount), 0)
        FROM waste_records
        """;

    return jdbcTemplate.queryForObject(sql, Double.class);
}

public Integer getTotalWastedQuantity() {

    String sql = """
        SELECT COALESCE(SUM(quantity_wasted), 0)
        FROM waste_records
        """;

    return jdbcTemplate.queryForObject(sql, Integer.class);
}
public List<Map<String, Object>> getWasteByReason() {

    String sql = """
        SELECT reason, SUM(quantity_wasted) AS total_quantity
        FROM waste_records
        GROUP BY reason
        """;

    return jdbcTemplate.queryForList(sql);
}

public List<WasteRecord> getAllWasteRecords() {

    String sql = "SELECT * FROM waste_records";

    return jdbcTemplate.query(sql, (rs, rowNum) -> {

        WasteRecord waste = new WasteRecord();

        waste.setWasteId(rs.getInt("waste_id"));
        waste.setBatchId(rs.getInt("batch_id"));
        waste.setQuantityWasted(rs.getInt("quantity_wasted"));
        waste.setReason(rs.getString("reason"));

        waste.setWasteDate(
            rs.getDate("waste_date").toLocalDate()
        );

        waste.setWastedAmount(
            rs.getDouble("wasted_amount")
        );

        return waste;
    });
}
}