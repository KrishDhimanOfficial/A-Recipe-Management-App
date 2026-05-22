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
    const [loading, setLoading] = useState({
        fetching: false,
        creating: false,
        updating: false,
        deleting: false
    })

    const getRecipes = useCallback(async (page: string) => {
        try {
            if (!session?.user?.id) return;
            setLoading(prev => ({ ...prev, fetching: true }))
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
        } finally {
            setLoading(prev => ({ ...prev, fetching: false }))
        }
    }, [session?.user?.id])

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
            if (!recipe.title?.trim() || !recipe.categoryIds || recipe.categoryIds.length === 0) {
                toast.error('Recipe title and category are required')
                return
            }

            setLoading(prev => ({ ...prev, creating: true }))

            const formData = new FormData()
            formData.append('recipe', JSON.stringify(recipe))
            if (recipe.images && recipe.images instanceof FileList) {
                Array.from(recipe.images).forEach((file) => {
                    formData.append('images', file)
                })
            }

            const res = await Fetch.post(`/add/recipe/${session?.user?.id}`, formData)
            
            if (res.success) {
                toast.success(res.message || 'Recipe created successfully')
                getRecipes(String(recipes.page))
            } else {
                toast.error(res.message || 'Failed to create recipe')
            }
        } catch (error: any) {
            console.error(error)
            toast.error(error.message || 'An unexpected error occurred')
        } finally {
            setLoading(prev => ({ ...prev, creating: false }))
        }
    }, [recipe, session, getRecipes, recipes.page])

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
            setLoading(prev => ({ ...prev, updating: true }))

            const formData = new FormData()
            formData.append('recipe', JSON.stringify(recipe))
            if (recipe.images && recipe.images instanceof FileList) {
                Array.from(recipe.images).forEach((file) => {
                    formData.append('images', file)
                })
            }

            const res = await Fetch.put(`/recipe/${recipeId}/${session?.user?.id}`, formData)
            
            if (res.success) {
                toast.success(res.message || 'Recipe updated successfully')
                getRecipes(String(recipes.page))
                getRecipe(recipeId)
            } else {
                toast.error(res.message || 'Failed to update recipe')
            }
        } catch (error: any) {
            console.error(error)
            toast.error(error.message || 'An unexpected error occurred')
        } finally {
            setLoading(prev => ({ ...prev, updating: false }))
        }
    }, [recipe, session, getRecipes, recipes.page, getRecipe])

    const removeRecipe = useCallback(async (recipeId: string) => {
        try {
            setLoading(prev => ({ ...prev, deleting: true }))
            const res = await Fetch.delete(`/recipe/${recipeId}/${session?.user?.id}`)
            if (res.success) {
                toast.success(res.message || 'Recipe deleted successfully')
                getRecipes(String(recipes.page))
            } else {
                toast.error(res.message || 'Failed to delete recipe')
            }
        } catch (error: any) {
            console.error(error)
            toast.error(error.message || 'An unexpected error occurred')
        } finally {
            setLoading(prev => ({ ...prev, deleting: false }))
        }
    }, [session, getRecipes, recipes.page])

    useEffect(() => { 
        if (session?.user?.id) {
            getRecipes(String(recipes.page)) 
        }
    }, [session?.user?.id, getRecipes])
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
        lastestRecipes,
        loading
    }
}