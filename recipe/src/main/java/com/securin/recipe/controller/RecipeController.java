package com.securin.recipe.controller;


import com.securin.recipe.model.Recipe;
import com.securin.recipe.service.RecipeService;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/recipes")
@AllArgsConstructor
@CrossOrigin
public class RecipeController {

    private final RecipeService recipeService;

    @GetMapping
    public Map<String, Object> getAllRecipes(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int limit
    ) {
        Page<Recipe> result = recipeService.getAllRecipes(page, limit);

        Map<String, Object> response = new HashMap<>();
        response.put("page", page);
        response.put("limit", limit);
        response.put("total", result.getTotalElements());
        response.put("data", result.getContent());

        return response;
    }


    @GetMapping("/search")
    public Map<String, Object>  searchRecipes(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String cuisine,
            @RequestParam(required = false) String rating,
            @RequestParam(required = false, name = "total_time") String totalTime,
            @RequestParam(required = false) String serves,

            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int limit
    ){

        return recipeService.searchRecipes(
                title,
                cuisine,
                rating,
                totalTime,
                serves,
                page,
                limit
        );
    }





}
