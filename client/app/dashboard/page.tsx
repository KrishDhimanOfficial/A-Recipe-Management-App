'use client'
import { AppSidebar } from '@/components/app-sidebar';
import { useSession } from "next-auth/react"
import { ModeToggle } from '@/components/mode-toggle';
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar"
import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
} from "@/components/ui/resizable"
import { Separator } from "@/components/ui/separator"
import { CrossIcon, SaveIcon, SquarePen, Trash, X, } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useEffect, useRef, useState } from 'react'
import RecipeCard from '@/components/RecipeCard';
import AddRecipe from '@/components/AddRecipe';
import ViewRecipe from '@/components/ViewRecipe';
import { RecipeInterface, useRecipeManager } from '@/hooks/useRecipemanager';
import { AlertDialog } from '@/components/AlertDialog';

const Dashboard = () => {
    const { recipes, recipe, setRecipe, getRecipe, getRecipes, editRecipe, createRecipe, removeRecipe } = useRecipeManager()
    const [recipeId, setrecipeId] = useState('')
    const [isAddRecipeVisible, setAddRecipeVisible] = useState(false)
    const [viewRecipeVisible, setViewRecipeVisible] = useState(false)
    const scrollRef = useRef(null)

    const viewRecipe = (id: string) => {
        setAddRecipeVisible(false)
        setViewRecipeVisible(true)
        getRecipe(id)
        setrecipeId(id)
    }

    const TrashButton = () => (
        <Button
            className={`h-10 bg-red-500 hover:bg-red-600 rounded-full p-1 cursor-pointer ${viewRecipeVisible ? 'block' : 'hidden'}`}>
            <Trash />
        </Button>
    )

    useEffect(() => {
        const el: any = scrollRef.current;

        const handleScroll = () => {
            if (!el) return;

            const bottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 10;

            if (bottom) {
                // @ts-ignore
                getRecipes(String(recipes.page + 1), session?.user?.id)
            }
        }

        el.addEventListener('scroll', handleScroll)

        return () => el.removeEventListener('scroll', handleScroll)
    }, [recipes])

    return (
        <SidebarProvider>
            <AppSidebar
                setrecipeId={setrecipeId}
                setViewRecipeVisible={setViewRecipeVisible}
                viewRecipe={viewRecipe}
            />
            <SidebarInset>
                <header className="bg-background sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b px-4">
                    <SidebarTrigger className="-ml-1" />
                    <Separator orientation="vertical" className="mr-2 h-4" />
                    <div className='ms-auto flex gap-2'>

                        <Button
                            onClick={() => { setRecipe({}); setAddRecipeVisible(true); setViewRecipeVisible(false) }}
                            className={`h-10 bg-primary rounded-full p-1 cursor-pointer ${isAddRecipeVisible ? 'hidden' : 'block'}`}>
                            <CrossIcon />
                        </Button>

                        <Button
                            onClick={() => { getRecipe(recipeId); setAddRecipeVisible(true); setViewRecipeVisible(false) }}
                            className={`h-10 bg-primary rounded-full p-1 cursor-pointer hidden ${viewRecipeVisible ? 'block' : 'hidden'}`}>
                            <SquarePen />
                        </Button>

                        <Button
                            onClick={() => {
                                // @ts-ignore
                                if (recipe.id) {
                                    editRecipe(recipeId)
                                } else {
                                    // @ts-ignore
                                    createRecipe()
                                }
                            }}
                            className={`h-10 bg-primary rounded-full p-1 cursor-pointer ${isAddRecipeVisible ? 'block' : 'hidden'}`}>
                            <SaveIcon />
                        </Button>

                        <Button
                            onClick={() => { setAddRecipeVisible(false) }}
                            className={`h-10 bg-primary rounded-full p-1 cursor-pointer ${isAddRecipeVisible ? 'block' : 'hidden'}`}>
                            <X />
                        </Button>

                        <AlertDialog
                            onConfirm={() => { removeRecipe(recipeId); setViewRecipeVisible(false) }}
                            button={TrashButton()}
                        />

                        <ModeToggle />

                    </div>

                </header>
                <ResizablePanelGroup
                    direction="horizontal"
                    className="max-w-full border md:min-w-[450px]"
                >
                    <ResizablePanel defaultSize={50}>
                        <div ref={scrollRef} className="h-screen overflow-y-hidden">
                            {recipes.data?.length === 0 && (
                                <p className="text-center text-gray-500 my-7">No recipes found</p>
                            )}
                            {
                                recipes.data?.map((recipe: RecipeInterface) => (
                                    <RecipeCard
                                        key={recipe.id}
                                        recipe={recipe}
                                        viewRecipe={() => recipe.id && viewRecipe(recipe.id)}
                                    />
                                ))
                            }
                        </div>
                    </ResizablePanel>
                    <ResizableHandle />
                    {
                        isAddRecipeVisible && (
                            <AddRecipe recipe={recipe} setRecipe={setRecipe} />
                        )
                    }
                    {
                        viewRecipeVisible && (
                            <ViewRecipe recipe={recipe} />
                        )
                    }
                </ResizablePanelGroup>
            </SidebarInset>
        </SidebarProvider >
    )
}

export default Dashboard