## Introduction

This is a recipe web application where User can search for their favourite dish recipe. Once user search for the certain dish it shows that dish and then a user can view the recipe.

For this project, we don’t have any particular database for the dish and recipe. In this web application, we have used API of mealdb.api that helps to fetch recipes.

## Technical Flow

Once the user search for the dish in the search box and hits enter, it runs fetch request from the browser to mealdb API. This API searches from his own database for the dish queried by the user. Once it gets result, API forwards it to Recipe website and users can now see their dish.

## Technical Architecture

This is a frontend only web app. All data comes from MealDB public API, so no backend or database needed.

***Language/Tools***: HTML, CSS and Vanilla Javascript

## Screenshots
<img width="1917" height="872" alt="Screenshot 2026-12-08 083650" src="https://github.com/user-attachments/assets/56c070e6-6bf8-4945-8bcd-2fc09b66ff48" />
Home page with search box

<img width="1895" height="867" alt="Screenshot 2026-12-08 083712" src="https://github.com/user-attachments/assets/7d0f2569-39f4-45d5-ac54-2ae69f4f93e2" />
Recipe view for Rock Cakes

<img width="1891" height="866" alt="Screenshot 2026-12-08 083732" src="https://github.com/user-attachments/assets/aecb3a71-bb90-4f8d-99b4-b74eeee99fc3" />
Search results for "Cake"
