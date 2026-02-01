package com.securin.recipe.specification;

import com.securin.recipe.model.Recipe;
import jakarta.persistence.criteria.Expression;
import org.springframework.data.jpa.domain.Specification;

public class RecipeSpecification {

    public static Specification<Recipe> titleLike(String title) {
        return (root, query, cb) ->
                cb.like(cb.lower(root.get("title")),
                        "%" + title.toLowerCase() + "%");
    }

    public static Specification<Recipe> cuisineLike(String cuisine) {
        return (root, query, cb) ->
                cb.like(cb.lower(root.get("cuisine")),
                        "%" + cuisine.toLowerCase() + "%");
    }



    public static Specification<Recipe> compareNumber(
            String field, String operator, Double value) {

        return (root, query, cb) -> {
            Expression<Double> fieldExpr =
                    root.get(field).as(Double.class);

            return switch (operator) {
                case ">=" -> cb.greaterThanOrEqualTo(fieldExpr, value);
                case "<=" -> cb.lessThanOrEqualTo(fieldExpr, value);
                case ">"  -> cb.greaterThan(fieldExpr, value);
                case "<"  -> cb.lessThan(fieldExpr, value);
                case "="  -> cb.equal(fieldExpr, value);
                default   -> null;
            };
        };
    }


}
