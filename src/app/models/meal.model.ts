/*---------------------*\
      List models
\*---------------------*/
export interface MealList {
  meals: Meal[];
}

export interface Meal {
  strMeal: string;
  strMealThumb: string;
  idMeal: string;
  strArea: string;
  strCountry: string;
}

/*---------------------*\
      Detail models
\*---------------------*/
export interface MealDetailsList {
  meals: MealDetailsRaw[];
}

// Meal details returned by de API
export interface MealDetailsRaw {
  idMeal: string;
  strMeal: string;
  strMealAlternate: string | null;
  strCategory: string;
  strArea: string;
  strCountry: string;
  strInstructions: string;
  strMealThumb: string;
  strTags: string | null;
  strYoutube: string | null;
  strSource: string | null;
  strImageSource: string | null;
  strCreativeCommonsConfirmed: string | null;
  dateModified: string | null;

  [key: string]: string | null | undefined; // Map to avoid repeating 20 'strIngredient??' and 20 'strMeasure??'.
}

// Meal details cleaned for the proyect
export interface MealDetails {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strTags: string | null;
  strYoutube: string | null;
  ingredients: string[];
  measures: string[];
  instructions: string[];
}
