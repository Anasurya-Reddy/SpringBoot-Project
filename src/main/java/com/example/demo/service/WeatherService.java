package com.example.demo.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
public class WeatherService {

    @Value("${weather.api.key}")
    private String apiKey;

    public Map<String, Object> getWeather(String city) {

        String url =
                "https://api.weatherapi.com/v1/current.json?key="
                        + apiKey
                        + "&q="
                        + city;

        RestTemplate restTemplate = new RestTemplate();

        return restTemplate.getForObject(
                url,
                Map.class
        );
    }
}