package com.securin.recipe.service;

import com.securin.recipe.model.Recipe;
import com.securin.recipe.repository.RecipeRepository;
import com.securin.recipe.specification.RecipeSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class RecipeService {

    private final RecipeRepository recipeRepository;


    //paginaiton
    public Page<Recipe> getAllRecipes(int page, int limit) {
            Pageable pageable = PageRequest.of(
                    page - 1,
                    limit,
                    Sort.by("rating").descending());
            return recipeRepository.findAll(pageable);
    }


    //search
    public Map<String, Object> searchRecipes(
            String title,
            String cuisine,
            String rating,
            String totalTime,
            String serves,

            int page,
            int limit) {

        Pageable pageable = PageRequest.of(
                page - 1,
                limit,
                Sort.by("rating").descending());

        Specification<Recipe> spec = null;

        // title filter
        if (title != null) {
            spec = RecipeSpecification.titleLike(title);
        }

        //cuisine filter
        if (cuisine != null) {
            spec = (spec == null)
                    ? RecipeSpecification.cuisineLike(cuisine)
                    : spec.and(RecipeSpecification.cuisineLike(cuisine));
        }

        //rating filter
        if (rating != null) {
            Specification<Recipe> ratingSpec = parseCondition("rating", rating);
            spec = (spec == null) ? ratingSpec : spec.and(ratingSpec);
        }


        //total time filter
        if (totalTime != null) {
            Specification<Recipe> timeSpec = parseCondition("totalTime", totalTime);
            spec = (spec == null) ? timeSpec : spec.and(timeSpec);
        }


        //nu of people serves filter
        if (serves != null) {
            Specification<Recipe> servesSpec = parseCondition("serves", serves);
            spec = (spec == null) ? servesSpec : spec.and(servesSpec);
        }


        Page<Recipe> result = (spec == null)
                ? recipeRepository.findAll(pageable)
                : recipeRepository.findAll(spec, pageable);

        return Map.of(
                "page", page,
                "limit", limit,
                "total", result.getTotalElements(),
                "data", result.getContent()
        );

    }



    private Specification<Recipe> parseCondition(
            String field, String input) {

        String operator = extractOperator(input);

        Double value = Double.parseDouble(
                input.replace(operator, ""));

        return RecipeSpecification.compareNumber(
                field, operator, value);
    }


    //extract the operator from the parms and return it
    private String extractOperator(String input) {
        if (input.startsWith(">="))
            return ">=";
        if (input.startsWith("<="))
            return "<=";
        if (input.startsWith(">"))
            return ">";
        if (input.startsWith("<"))
            return "<";
        return "=";
    }


}





