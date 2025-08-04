# Welcome, Candidate!

## Project: The Recipe Book Application

You are taking over development for an in-progress **"Recipe Book"** web application. This platform is intended for users to discover, create, and manage their favorite recipes.

### Core Features

- A homepage to browse and filter all recipes.
- A pinning system for favorite recipes.
- A detail page to view a recipe's ingredients and other metadata.
- A multi-step form for creating, editing, or "forking" existing recipes.
- A simple "Pantry Manager" to keep track of available ingredients.

---

## Your Task

The previous developer left suddenly, and the application is in an unstable state. Users have reported several issues that are hindering their experience. Your task is to act as the new developer on the project: identify the problems based on the user feedback below, debug the codebase, and implement the necessary fixes.

### List of Reported Issues

1. **Inaccurate Ratings**  
   Users have noticed that the average star ratings displayed on recipe detail pages seem to be calculated incorrectly.

2. **Disappearing Pantry**  
   Ingredients added to the **"My Pantry"** page disappear every time the user refreshes the browser or navigates to another page.

3. **Form Amnesia**  
   When using the multi-step **Recipe Builder**, any information entered in a step is lost if the user navigates to the next step and then clicks "Back".

4. **Premature Redirect**  
   After submitting a new recipe, the app immediately redirects to the homepage, but the new recipe doesn't show up in the list for several seconds, confusing the user.

5. **Faulty Ingredient Validation**  
   In the recipe form, the validation for ingredient quantities appears to be inverted—it shows an error for valid numbers and no error for invalid ones.

6. **(Bonus) Unnecessary Restrictions**  
   Users have complained about arbitrary rules in the form, like tags having a specific length.

---

## Deliverables

- The fixed codebase.
- A `DEVELOPER_LOG.md` file briefly explaining the root cause of each bug and the approach you took to fix it.
