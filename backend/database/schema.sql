--Users
CREATE TABLE Users (
user_id INT AUTO_INCREMENT PRIMARY KEY,
firebase_uid VARCHAR(255) UNIQUE,
name VARCHAR(100) NOT NULL,
email VARCHAR(100) UNIQUE NOT NULL,
password VARCHAR(255) NOT NULL,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP );

--Meals
CREATE TABLE Meals (
meal_id INT AUTO_INCREMENT PRIMARY KEY,
meal_name VARCHAR(100) NOT NULL,
meal_type ENUM('breakfast', 'lunch', 'dinner', 'snack') NOT NULL );

--Recipes
CREATE TABLE Recipes (
recipe_id INT AUTO_INCREMENT PRIMARY KEY,
meal_id INT,
recipe_name VARCHAR(100) NOT NULL,
description TEXT,
calories INT,
FOREIGN KEY (meal_id) REFERENCES Meals(meal_id) ON DELETE CASCADE,
added_by_user_id INT,
FOREIGN KEY (added_by_user_id) REFERENCES Users(user_id) ON DELETE CASCADE );


--Ingredients
CREATE TABLE Ingredients (
ingredient_id INT AUTO_INCREMENT PRIMARY KEY,
ingredient_name VARCHAR(100) NOT NULL );

--RecipeIngredients
CREATE TABLE RecipeIngredients (
recipe_id INT,
ingredient_id INT,
quantity VARCHAR(50),
PRIMARY KEY (recipe_id, ingredient_id),
FOREIGN KEY (recipe_id) REFERENCES Recipes(recipe_id) ON DELETE CASCADE,
FOREIGN KEY (ingredient_id) REFERENCES Ingredients(ingredient_id) ON DELETE CASCADE );

--MealPlans
CREATE TABLE MealPlans (
plan_id INT AUTO_INCREMENT PRIMARY KEY,
user_id INT,
plan_name VARCHAR(100),
start_date DATE,
end_date DATE,
FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE );

--UserPreferences
CREATE TABLE UserPreferences (
preference_id INT AUTO_INCREMENT PRIMARY KEY,
user_id INT,
preference_type ENUM('vegan', 'vegetarian', 'keto', 'gluten-free', 'none') DEFAULT 'none',
FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE );
