package com.example.demo.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
public class JokeService {

    public String getRandomJoke() {

        String url =
            "https://official-joke-api.appspot.com/random_joke";

        RestTemplate restTemplate = new RestTemplate();

        Map<?, ?> response =
            restTemplate.getForObject(
                url,
                Map.class
            );

        return response.get("setup")
                + " 😂 "
                + response.get("punchline");
    }
}