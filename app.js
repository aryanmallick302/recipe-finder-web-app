//accessing required elements using JS
const searchBox = document.querySelector(".search-field");
const searchBtn = document.querySelector(".search-btn");
const recipeContainer = document.querySelector(".recipe-container");
const recipeDetailsContent = document.querySelector(".recipe-details-content");
const recipeCloseBtn = document.querySelector(".recipe-close-btn");


//function to get recipe
const fetchRecipe = async (query) => {
    //fetching content using api
    recipeContainer.innerHTML = "<h2>fetching recipe....</h2>"
    const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
    const response = await data.json();


    //using required details access by API
    //error handling using try catch block
    try {
        recipeContainer.innerHTML = "";
        response.meals.forEach(meal => {
            console.log(meal);
            const recipeDiv = document.createElement('div');
            recipeDiv.classList.add('recipe');
            recipeDiv.innerHTML = `
            <img src="${meal.strMealThumb}">
            <h3>${meal.strMeal}</h3>
            <p> Belongs to <span>${meal.strArea}</span></p>
            `
            recipeContainer.appendChild(recipeDiv);
            const button = document.createElement("button");
            button.innerText = "view recipe";
            button.classList.add("recipe-button");
            recipeDiv.appendChild(button);
            
            //adding EVENT LISTENER to recipe button
            button.addEventListener("click", () => {
                recipeOpenPopUp(meal);
            })
    
            recipeCloseBtn.addEventListener("click", () => {
                recipeClosePopUp(meal);
            })
           
        }) 
    } catch (error) {
        recipeContainer.innerHTML = `<h2>Error in fetching recipe</h2>`;
    }
    
}

//function for open popUp
const recipeOpenPopUp = (meal) => {
    
    recipeDetailsContent.innerHTML = `
    <h2>${meal.strMeal}</h2>
    <p>${meal.strInstructions}</p>
   `

   recipeDetailsContent.parentElement.style.display = "block";
}

//function for close popup
const recipeClosePopUp = (meal) => {
    recipeDetailsContent.parentElement.style.display = "none";
}

searchBtn.addEventListener("click" ,(evt) => {
    evt.preventDefault();
    const searchInput = searchBox.value.trim();

    if(!searchInput){
        recipeContainer.innerHTML = `<h2>Enter Recipe name in search box</h2>`;
        return;
    }
    fetchRecipe(searchInput);
})
