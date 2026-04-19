package com.example.demo;

import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.stream.*;

@RestController
@CrossOrigin
public class SearchController {

    private List<String> database = Arrays.asList(
        "banana", "batata", "bola",
        "cachorro", "casa", "carro",
        "computador", "celular"
    );

    @GetMapping("/search")
    public List<String> search(@RequestParam String query) {
        return database.stream()
                .filter(item -> item.startsWith(query))
                .collect(Collectors.toList());
    }
}