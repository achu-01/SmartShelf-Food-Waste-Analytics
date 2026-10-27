package com.example.smart_food_waste.controller;

import com.example.smart_food_waste.model.StockBatch;
import com.example.smart_food_waste.service.StockBatchService;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
public class StockBatchController {

    private final StockBatchService stockBatchService;

    public StockBatchController(StockBatchService stockBatchService) {
        this.stockBatchService = stockBatchService;
    }

    @GetMapping("/stock-batches")
    public List<StockBatch> getStockBatches() {
        return stockBatchService.getAllStockBatches();
    }

    @PostMapping("/stock-batches")
    public String addStockBatch(@RequestBody StockBatch batch) {
        stockBatchService.addStockBatch(batch);
        return "Stock batch added successfully!";
    }
    @GetMapping("/stock-batches/expiring")
public List<StockBatch> getExpiringBatches() {
    return stockBatchService.getExpiringBatches();
}
}