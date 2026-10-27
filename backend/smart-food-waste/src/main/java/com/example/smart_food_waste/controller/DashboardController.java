package com.example.smart_food_waste.controller;

import com.example.smart_food_waste.service.WasteRecordService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {

    private final WasteRecordService wasteRecordService;

    public DashboardController(WasteRecordService wasteRecordService) {
        this.wasteRecordService = wasteRecordService;
    }

    @GetMapping("/dashboard/summary")
    public Map<String, Object> getDashboardSummary() {

        Map<String, Object> summary = new HashMap<>();

        summary.put("totalWastedAmount",
                wasteRecordService.getTotalWastedAmount());

        summary.put("totalWastedQuantity",
                wasteRecordService.getTotalWastedQuantity());

        summary.put("wasteByReason",
                wasteRecordService.getWasteByReason());

        return summary;
    }
}