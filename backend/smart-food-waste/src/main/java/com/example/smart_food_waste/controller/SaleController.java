package com.example.smart_food_waste.controller;

import com.example.smart_food_waste.model.Sale;
import com.example.smart_food_waste.service.SaleService;

import java.util.List;

import org.springframework.web.bind.annotation.*;

@RestController
public class SaleController {

    private final SaleService saleService;

    public SaleController(SaleService saleService) {
        this.saleService = saleService;
    }

    @PostMapping("/sales")
    public String addSale(@RequestBody Sale sale) {
        saleService.addSale(sale);
        return "Sale added successfully!";
    }

        @GetMapping("/sales")
    public List<Sale> getAllSales() {
        return saleService.getAllSales();
    }
}