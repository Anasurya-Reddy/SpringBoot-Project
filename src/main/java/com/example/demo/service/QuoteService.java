package com.example.demo.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
public class QuoteService {

    public String getRandomQuote() {

        String url = "https://zenquotes.io/api/random";

        RestTemplate restTemplate = new RestTemplate();

        Object[] response =
                restTemplate.getForObject(
                        url,
                        Object[].class
                );

        if (response != null && response.length > 0) {

            Map<?, ?> quote =
                    (Map<?, ?>) response[0];

            return quote.get("q")
                    + " - "
                    + quote.get("a");
        }

        return "No quote available.";
    }
}