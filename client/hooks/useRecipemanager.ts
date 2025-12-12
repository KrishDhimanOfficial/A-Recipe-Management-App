import { useCallback, useEffect, useState } from "react"
import Fetch from "./Fetch"
import { toast } from "sonner"
import { useSession } from "next-auth/react"

export interface RecipeInterface {
    id?: string
    title?: string
    categoryIds?: Array<string>
    categories?: Array<{ id: string, name: string }>
    images?: string[] | null
    source?: string
    servings?: string
    prepTime?: string
    cookTime?: string
    totalTime?: string
    note?: string
    desc?: string
    ingredients?: string
    instructions?: string
    nutrition?: string
}


export const useRecipeManager = () => {
    const { data: session }: any = useSession()
    const [recipes, setRecipes] = useState({ page: 1, total: 0, data: [] })
    const [lastestRecipes, setLastestRecipes] = useState([])
    const [recipe, setRecipe] = useState<RecipeInterface>({})

    const getRecipes = useCallback(async (page: string) => {
        try {
            const res = await Fetch.get(`/recipes?page=${page}&userId=${session?.user?.id}`, {})
            if (res.success) {
                setLastestRecipes(res.latestRecipes.map((recipe: RecipeInterface) => ({ title: recipe.title, url: recipe.id })))
                setRecipes(
                    {
                        data: res.recipes,
                        page: res.page,
                        total: res.total
                    }
                )
            }
        } catch (error) {
            console.error(error)
        }
    }, [])

    const handleRemoveUploadImage = useCallback(async (recipeId: string, img: string) => {
        try {
            const res = await Fetch.put(`/remove/recipe/image/${recipeId}/${session?.user?.id}`, { img })
            if (res.success) return res.image
            return
        } catch (error) {
            console.error(error)
        }
    }, [])

    const createRecipe = useCallback(async () => {
        try {
            if (!recipe.title?.trim() || recipe.categoryIds?.length === 0) {
                toast('Recipe title is required')
                return
            }

            const formData = new FormData()
            formData.append('recipe', JSON.stringify(recipe))
            if (recipe.images && recipe.images instanceof FileList) {
                Array.from(recipe.images).forEach((file) => {
                    formData.append('images', file)
                })
            }

            const res = await Fetch.post(`/add/recipe/${session?.user?.id}`, formData)
            res.success && getRecipes(String(recipes.page))

        } catch (error) {
            console.error(error)
        }
    }, [recipe, session])

    const getRecipe = useCallback(async (recipeId: string) => {
        try {
            const res = await Fetch.get(`/recipe/${recipeId}/${session?.user?.id}`, {})
            res.success && setRecipe(res.recipe)
            return res.recipe
        } catch (error) {
            console.error(error)
        }
    }, [session])

    const editRecipe = useCallback(async (recipeId: string) => {
        try {
            const formData = new FormData()
            formData.append('recipe', JSON.stringify(recipe))
            if (recipe.images && recipe.images instanceof FileList) {
                Array.from(recipe.images).forEach((file) => {
                    formData.append('images', file)
                })
            }

            const res = await Fetch.put(`/recipe/${recipeId}/${session?.user?.id}`, formData)
            res.success && getRecipes(String(recipes.page)), getRecipe(recipeId)
        } catch (error) {
            console.error(error)
        }
    }, [recipe, session])

    const removeRecipe = useCallback(async (recipeId: string) => {
        try {
            const res = await Fetch.delete(`/recipe/${recipeId}/${session?.user?.id}`)
            res.success && getRecipes(String(recipes.page))
        } catch (error) {
            console.error(error)
        }
    }, [recipe, session, getRecipes])

    useEffect(() => { getRecipes(String(recipes.page)) }, [])
    return {
        recipe,
        setRecipe,
        recipes,
        setRecipes,
        createRecipe,
        getRecipes,
        editRecipe,
        removeRecipe,
        getRecipe,
        handleRemoveUploadImage,
        lastestRecipes
    }
}