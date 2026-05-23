import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import {
  Meal,
  MealDetails,
  MealDetailsList,
  MealDetailsRaw,
  MealList,
} from '../models/meal.model';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private http = inject(HttpClient);
  private apiURL = 'https://www.themealdb.com/api/json/v1/1/';

  getMeals(): Observable<Meal[]> {
    return this.http
      .get<MealList>(`${this.apiURL}filter.php?c=Pasta`)
      .pipe(map((response) => response.meals));
  }

  getMealById(mealId: string): Observable<MealDetails | null> {
    return this.http
      .get<MealDetailsList>(`${this.apiURL}lookup.php?i=${mealId}`)
      .pipe(
        map((response) => {
          if (!response || !response.meals || response.meals.length === 0) {
            return null;
          }

          const rawMeal = response.meals[0];
          return this.cleanMealDetailsData(rawMeal);
        }),
      );
  }

  private cleanMealDetailsData(rawMeal: MealDetailsRaw): MealDetails {
    const ingredients: string[] = [];
    const measures: string[] = [];

    Object.keys(rawMeal).forEach((key) => {
      const value = rawMeal[key];

      if (value?.trim()) {
        if (key.startsWith('strIngredient')) {
          ingredients.push(value.trim());
        } else if (key.startsWith('strMeasure')) {
          measures.push(value.trim());
        }
      }
    });

    const steps: string[] = rawMeal.strInstructions
      .split('. ')
      .map((step) => step.trim())
      .filter((step) => step.length > 0);

    return {
      idMeal: rawMeal.idMeal,
      strMeal: rawMeal.strMeal,
      strCategory: rawMeal.strCategory,
      strArea: rawMeal.strArea,
      strInstructions: rawMeal.strInstructions,
      strMealThumb: rawMeal.strMealThumb,
      strTags: rawMeal.strTags,
      strYoutube: rawMeal.strYoutube,
      ingredients,
      measures,
      instructions: steps,
    };
  }
}
