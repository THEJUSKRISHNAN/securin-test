package com.securin.recipe;

import com.securin.recipe.model.Recipe;
import com.securin.recipe.repository.RecipeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.io.InputStream;

@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {

    private final RecipeRepository recipeRepository;
    private final ObjectMapper objectMapper;

    @Override
    public void run(String... args) throws Exception {

        if (recipeRepository.count() > 0) return;

        InputStream is = new ClassPathResource("recipes.json").getInputStream();
        JsonNode root = objectMapper.readTree(is);

        for (JsonNode node : root) {

            Recipe recipe = new Recipe();

            recipe.setTitle(node.path("title").asText());
            recipe.setCuisine(node.path("cuisine").asText());

            recipe.setRating(parseFloat(node.get("rating")));
            recipe.setPrepTime(parseInt(node.get("prep_time")));
            recipe.setCookTime(parseInt(node.get("cook_time")));
            recipe.setTotalTime(parseInt(node.get("total_time")));

            recipe.setDescription(node.path("description").asText());
            recipe.setNutrients(node.path("nutrients").toString());
            recipe.setServes(node.path("serves").asText());

            recipeRepository.save(recipe);
        }
    }

    private Float parseFloat(JsonNode node) {
        if (node == null || node.asText().equalsIgnoreCase("NaN")) return null;
        return (float) node.asDouble();
    }

    private Integer parseInt(JsonNode node) {
        if (node == null || node.asText().equalsIgnoreCase("NaN")) return null;
        return node.asInt();
    }
}
