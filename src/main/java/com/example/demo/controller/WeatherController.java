package com.example.demo.controller;

import com.example.demo.service.WeatherService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
public class WeatherController {

        private final WeatherService weatherService;

        public WeatherController(WeatherService weatherService) {
                this.weatherService = weatherService;
        }

        @GetMapping("/api/weather")
        public Map<String, Object> getWeather(
                        @RequestParam String city) {

                Map<String, Object> apiResponse = weatherService.getWeather(city);

                Map<String, Object> result = new HashMap<>();

                Map<String, Object> location = (Map<String, Object>) apiResponse.get("location");

                Map<String, Object> current = (Map<String, Object>) apiResponse.get("current");

                Map<String, Object> condition = (Map<String, Object>) current.get("condition");

                result.put(
                                "city",
                                location.get("name"));

                result.put(
                                "temperature",
                                current.get("temp_c") + "°C");

                result.put(
                                "humidity",
                                current.get("humidity") + "%");

                result.put(
                                "windSpeed",
                                current.get("wind_kph") + " km/h");

                result.put(
                                "condition",
                                condition.get("text"));

                result.put(
                                "icon",
                                condition.get("icon"));

                result.put(
                                "isDay",
                                current.get("is_day"));

                result.put(
                                "lastUpdated",
                                current.get("last_updated"));

                return result;
        }

        @GetMapping("/api/weather/location")
        public Map<String, Object> getWeatherByLocation(
                        @RequestParam double lat,
                        @RequestParam double lon) {

                Map<String, Object> apiResponse = weatherService.getWeather(
                                lat + "," + lon);

                Map<String, Object> result = new HashMap<>();

                Map<String, Object> location = (Map<String, Object>) apiResponse.get("location");

                Map<String, Object> current = (Map<String, Object>) apiResponse.get("current");

                Map<String, Object> condition = (Map<String, Object>) current.get("condition");

                result.put("city",
                                location.get("name"));

                result.put("temperature",
                                current.get("temp_c") + "°C");

                result.put("humidity",
                                current.get("humidity") + "%");

                result.put("windSpeed",
                                current.get("wind_kph") + " km/h");

                result.put("condition",
                                condition.get("text"));

                result.put("icon",
                                condition.get("icon"));

                result.put(
                                "condition",
                                condition.get("text"));

                result.put(
                                "icon",
                                condition.get("icon"));

                return result;
        }

        @GetMapping("/api/forecast")
        public Map<String, Object> getForecast(
                        @RequestParam String city) {

                return weatherService.getForecast(city);
        }

        @GetMapping("/api/suggestions")
public Object getSuggestions(
        @RequestParam String query) {

    return weatherService
            .getSuggestions(query);
}
}