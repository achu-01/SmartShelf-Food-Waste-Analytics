package com.example.smart_food_waste.service;

import com.example.smart_food_waste.dao.WasteRecordDAO;
import com.example.smart_food_waste.model.WasteRecord;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class WasteRecordService {

    private final WasteRecordDAO wasteRecordDAO;

    public WasteRecordService(WasteRecordDAO wasteRecordDAO) {
        this.wasteRecordDAO = wasteRecordDAO;
    }

    public int addWaste(WasteRecord waste) {
        return wasteRecordDAO.addWaste(waste);
    }
    public Double getTotalWastedAmount() {
    return wasteRecordDAO.getTotalWastedAmount();
}
public Integer getTotalWastedQuantity() {
    return wasteRecordDAO.getTotalWastedQuantity();
}
public List<Map<String, Object>> getWasteByReason() {
    return wasteRecordDAO.getWasteByReason();
}

public List<WasteRecord> getAllWasteRecords() {
    return wasteRecordDAO.getAllWasteRecords();
}
}