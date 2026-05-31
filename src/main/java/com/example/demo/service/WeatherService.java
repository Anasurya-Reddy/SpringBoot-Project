package com.example.demo.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
public class WeatherService {

    @Value("${weather.api.key}")
    private String apiKey;

    private final RestTemplate restTemplate =
            new RestTemplate();

    public Map<String, Object> getWeather(String city) {

        String url =
                "https://api.weatherapi.com/v1/current.json?key="
                        + apiKey
                        + "&q="
                        + city;

        return restTemplate.getForObject(
                url,
                Map.class
        );
    }

    public Map<String, Object> getForecast(String city) {

        String url =
                "https://api.weatherapi.com/v1/forecast.json?key="
                        + apiKey
                        + "&q="
                        + city
                        + "&days=3";

        return restTemplate.getForObject(
                url,
                Map.class
        );
    }

    public Object getSuggestions(String query) {

    String url =
            "https://api.weatherapi.com/v1/search.json?key="
                    + apiKey
                    + "&q="
                    + query;

    return restTemplate.getForObject(
            url,
            Object.class
    );
}
}