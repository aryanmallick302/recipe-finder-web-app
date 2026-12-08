# RECIPE FINDER

## Introduction

This is a recipe web application where User can search for their favourite dish recipe. Once user search for the certain dish it shows that dish and then a user can view the recipe.

For this project, we don’t have any particular database for the dish and recipe. In this web application, we have used API of mealdb.api that helps to fetch recipes.

## Technical Flow

Once the user search for the dish in the search box and hits enter, it runs fetch request from the browser to mealdb API. This API searches from his own database for the dish queried by the user. Once it gets result, API forwards it to Recipe website and users can now see their dish.

## Technical Architecture

This is a frontend only web app. All data comes from MealDB public API, so no backend or database needed.

***Language/Tools***: HTML, CSS and Vanilla Javascript

## Screenshots

![Home page with search box](images/home.png)

![Recipe view for Rock Cakes](images/recipe-view.png)

![Search results for "Cake"](images/search-results.png)
