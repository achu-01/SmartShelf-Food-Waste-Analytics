package com.example.smart_food_waste.controller;

import com.example.smart_food_waste.model.WasteRecord;
import com.example.smart_food_waste.service.WasteRecordService;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
public class WasteRecordController {

    private final WasteRecordService wasteRecordService;

    public WasteRecordController(WasteRecordService wasteRecordService) {
        this.wasteRecordService = wasteRecordService;
    }

    // Add Waste Record
    @PostMapping("/waste")
    public String addWaste(@RequestBody WasteRecord waste) {
        wasteRecordService.addWaste(waste);
        return "Waste record added successfully!";
    }

    // Get Total Wasted Amount
    @GetMapping("/waste/total-amount")
    public Double getTotalWastedAmount() {
        return wasteRecordService.getTotalWastedAmount();
    }

    // Get Total Wasted Quantity
    @GetMapping("/waste/total-quantity")
    public Integer getTotalWastedQuantity() {
        return wasteRecordService.getTotalWastedQuantity();
    }

    // Get Waste by Reason
    @GetMapping("/waste/by-reason")
    public List<Map<String, Object>> getWasteByReason() {
        return wasteRecordService.getWasteByReason();
    }

    // Get All Waste Records
    @GetMapping("/waste")
    public List<WasteRecord> getAllWasteRecords() {
        return wasteRecordService.getAllWasteRecords();
    }
}