package com.example.smart_food_waste.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    @GetMapping("/")
    public String home() {
        return "Smart Food Waste Analytics Backend is Running!";
    }
}