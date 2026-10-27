package com.example.smart_food_waste.service;

import com.example.smart_food_waste.dao.SaleDAO;
import com.example.smart_food_waste.model.Sale;

import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class SaleService {

    private final SaleDAO saleDAO;

    public SaleService(SaleDAO saleDAO) {
        this.saleDAO = saleDAO;
    }

    public int addSale(Sale sale) {
        return saleDAO.addSale(sale);
    }
    public List<Sale> getAllSales() {
    return saleDAO.getAllSales();
    }
}