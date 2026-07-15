import React from "react"
import IngredientsList from "./components/IngredientsList"
import ClaudeRecipe from "./components/ClaudeRecipe"
import { getRecipeFromMistral } from "./ai"

export default function Main() {
    const [ingredients, setIngredients] = React.useState(
        []
    )
    const [recipe, setRecipe] = React.useState("")
    const [isLoading, setIsLoading] = React.useState(false)
    const [error, setError] = React.useState("")

    async function getRecipe() {
        setIsLoading(true)
        setError("")
        setRecipe("")
        try {
            const recipeMarkdown = await getRecipeFromMistral(ingredients)
            if (!recipeMarkdown) {
                throw new Error("No recipe returned from the model.")
            }
            setRecipe(recipeMarkdown)
        } catch (err) {
            console.error(err)
            setError(err.message || "Failed to generate recipe. Please check your API key/token or try again later.")
        } finally {
            setIsLoading(false)
        }
    }

    function addIngredient(formData) {
        const newIngredient = formData.get("ingredient")
        setIngredients(prevIngredients => [...prevIngredients, newIngredient])
    }

    return (
        <main>
            <form action={addIngredient} className="add-ingredient-form">
                <input
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name="ingredient"
                />
                <button>Add ingredient</button>
            </form>

            {ingredients.length > 0 &&
                <IngredientsList
                    ingredients={ingredients}
                    getRecipe={getRecipe}
                />
            }

            {isLoading && (
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p>Chef Claude is writing down a recipe...</p>
                </div>
            )}

            {error && (
                <div className="error-message">
                    <strong>Error:</strong> {error}
                </div>
            )}

            {recipe && !isLoading && <ClaudeRecipe recipe={recipe} />}
        </main>
    )
}