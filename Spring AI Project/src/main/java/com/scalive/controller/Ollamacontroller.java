package com.scalive.controller;

import org.springframework.ai.ollama.OllamaChatModel;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins ="*")

public class Ollamacontroller {
	
	private final OllamaChatModel chatModel;

    public  Ollamacontroller (OllamaChatModel chatModel) {
        this.chatModel = chatModel;
    }

    @GetMapping("/{message}")
    public String chat(@PathVariable String message) {
        System.out.println("Received: " + message);
        return chatModel.call(message);
    }
}
