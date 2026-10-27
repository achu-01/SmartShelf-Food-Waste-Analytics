package com.example.smart_food_waste.model;

import java.time.LocalDate;

public class WasteRecord {

    private Integer wasteId;
    private Integer batchId;
    private Integer quantityWasted;
    private String reason;
    private LocalDate wasteDate;
    private Double wastedAmount;

    public WasteRecord() {
    }

    public Integer getWasteId() {
        return wasteId;
    }

    public void setWasteId(Integer wasteId) {
        this.wasteId = wasteId;
    }

    public Integer getBatchId() {
        return batchId;
    }

    public void setBatchId(Integer batchId) {
        this.batchId = batchId;
    }

    public Integer getQuantityWasted() {
        return quantityWasted;
    }

    public void setQuantityWasted(Integer quantityWasted) {
        this.quantityWasted = quantityWasted;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public LocalDate getWasteDate() {
        return wasteDate;
    }

    public void setWasteDate(LocalDate wasteDate) {
        this.wasteDate = wasteDate;
    }

    public Double getWastedAmount() {
        return wastedAmount;
    }

    public void setWastedAmount(Double wastedAmount) {
        this.wastedAmount = wastedAmount;
    }
}