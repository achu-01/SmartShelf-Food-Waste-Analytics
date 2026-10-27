package com.example.smart_food_waste.service;

import com.example.smart_food_waste.dao.StockBatchDAO;
import com.example.smart_food_waste.model.StockBatch;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StockBatchService {

    private final StockBatchDAO stockBatchDAO;

    public StockBatchService(StockBatchDAO stockBatchDAO) {
        this.stockBatchDAO = stockBatchDAO;
    }

    public int addStockBatch(StockBatch batch) {
        return stockBatchDAO.addStockBatch(batch);
    }

    public List<StockBatch> getAllStockBatches() {
        return stockBatchDAO.getAllStockBatches();
    }

    public List<StockBatch> getExpiringBatches() {
    return stockBatchDAO.getExpiringBatches();
}
}