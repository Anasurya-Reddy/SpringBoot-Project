package com.example.demo.controller;

import com.example.demo.service.JokeService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class JokeController {

    private final JokeService jokeService;

    public JokeController(
            JokeService jokeService) {

        this.jokeService = jokeService;
    }

    @GetMapping("/api/joke")
    public String getJoke() {

        return jokeService.getRandomJoke();
    }
}