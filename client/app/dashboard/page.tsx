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
import { Plus, SaveIcon, SquarePen, Trash, X, ChefHat, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { useEffect, useRef, useState } from 'react'
import RecipeCard from '@/components/RecipeCard';
import AddRecipe from '@/components/AddRecipe';
import ViewRecipe from '@/components/ViewRecipe';
import { RecipeInterface, useRecipeManager } from '@/hooks/useRecipemanager';
import { AlertDialog } from '@/components/AlertDialog';

const Dashboard = () => {
    const { data: session } = useSession()
    const { recipes, recipe, setRecipe, getRecipe, getRecipes, editRecipe, createRecipe, removeRecipe, loading } = useRecipeManager()
    const [recipeId, setrecipeId] = useState('')
    const [isAddRecipeVisible, setAddRecipeVisible] = useState(false)
    const [viewRecipeVisible, setViewRecipeVisible] = useState(false)
    const scrollRef = useRef<HTMLDivElement>(null)

    const viewRecipe = (id: string) => {
        setAddRecipeVisible(false)
        setViewRecipeVisible(true)
        getRecipe(id)
        setrecipeId(id)
    }

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        const handleScroll = () => {
            const bottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 10;
            const userId = (session?.user as any)?.id;
            if (bottom && userId) {
                // @ts-ignore
                getRecipes(String(recipes.page + 1), userId)
            }
        }

        el.addEventListener('scroll', handleScroll)
        return () => el.removeEventListener('scroll', handleScroll)
    }, [recipes, session, getRecipes])

    return (
        <SidebarProvider>
            <AppSidebar
                setrecipeId={setrecipeId}
                setViewRecipeVisible={setViewRecipeVisible}
                viewRecipe={viewRecipe}
            />
            <SidebarInset>
                <header className="bg-background/80 backdrop-blur-xl sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b border-border/40 px-4 z-20 shadow-sm">
                    <SidebarTrigger className="-ml-1" />
                    <Separator orientation="vertical" className="mr-2 h-4" />
                    <div className='ms-auto flex gap-2'>

                        <TooltipProvider delayDuration={200}>
                            {!isAddRecipeVisible && (
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button
                                            onClick={() => { setRecipe({} as any); setAddRecipeVisible(true); setViewRecipeVisible(false) }}
                                            className="h-10 w-10 bg-linear-to-tr from-primary to-primary/80 hover:from-primary hover:to-primary text-primary-foreground rounded-full p-0 cursor-pointer transition-all hover:scale-110 hover:shadow-primary/30 active:scale-95 shadow-md flex items-center justify-center">
                                            <Plus className="w-5 h-5" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Add Recipe</TooltipContent>
                                </Tooltip>
                            )}

                            {viewRecipeVisible && (
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button
                                            onClick={() => { getRecipe(recipeId); setAddRecipeVisible(true); setViewRecipeVisible(false) }}
                                            className="h-10 w-10 bg-linear-to-tr from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded-full p-0 cursor-pointer transition-all hover:scale-110 hover:shadow-blue-500/30 active:scale-95 shadow-md flex items-center justify-center">
                                            <SquarePen className="w-5 h-5" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Edit Recipe</TooltipContent>
                                </Tooltip>
                            )}

                            {isAddRecipeVisible && (
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button
                                            disabled={loading.creating || loading.updating}
                                            onClick={() => {
                                                if (recipe?.id) {
                                                    editRecipe(recipeId)
                                                } else {
                                                    // @ts-ignore
                                                    createRecipe()
                                                }
                                            }}
                                            className="h-10 w-10 bg-linear-to-tr from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-full p-0 cursor-pointer transition-all hover:scale-110 hover:shadow-green-500/30 active:scale-95 shadow-md flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed">
                                            {(loading.creating || loading.updating) ? <Loader2 className="w-5 h-5 animate-spin" /> : <SaveIcon className="w-5 h-5" />}
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Save Recipe</TooltipContent>
                                </Tooltip>
                            )}

                            {isAddRecipeVisible && (
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button
                                            onClick={() => { setAddRecipeVisible(false) }}
                                            className="h-10 w-10 bg-secondary/80 hover:bg-secondary text-secondary-foreground rounded-full p-0 cursor-pointer transition-all hover:scale-110 active:scale-95 shadow-md flex items-center justify-center border border-border/50">
                                            <X className="w-5 h-5" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Cancel</TooltipContent>
                                </Tooltip>
                            )}

                            {viewRecipeVisible && (
                                <AlertDialog
                                    onConfirm={() => { removeRecipe(recipeId); setViewRecipeVisible(false) }}
                                    button={
                                        <Button disabled={loading.deleting} className="h-10 w-10 bg-linear-to-tr from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 text-white rounded-full p-0 cursor-pointer transition-all hover:scale-110 hover:shadow-red-500/30 active:scale-95 shadow-md flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed">
                                            {loading.deleting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Trash className="w-5 h-5" />}
                                        </Button>
                                    }
                                />
                            )}
                        </TooltipProvider>

                        <div className="ml-2 pl-2 border-l border-border/50 flex items-center">
                            <ModeToggle />
                        </div>

                    </div>

                </header>
                <ResizablePanelGroup
                    direction="horizontal"
                    className="max-w-full border md:min-w-[450px]"
                >
                    <ResizablePanel defaultSize={40}>
                        <div ref={scrollRef} className="h-[calc(100vh-4rem)] overflow-y-auto px-4 py-4 scroll-smooth pb-16">
                            {loading.fetching && recipes.data?.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-64 mt-10 space-y-4">
                                    <Loader2 className="w-10 h-10 text-primary animate-spin" />
                                    <p className="text-sm text-muted-foreground">Loading recipes...</p>
                                </div>
                            ) : recipes.data?.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-64 mt-10 text-center space-y-4">
                                    <div className="p-5 bg-linear-to-br from-secondary/80 to-secondary/30 rounded-full shadow-inner border border-white/5 relative group">
                                        <div className="absolute inset-0 rounded-full border border-primary/20 animate-pulse" />
                                        <ChefHat className="w-10 h-10 text-primary/50 group-hover:text-primary/70 transition-colors" />
                                    </div>
                                    <p className="text-lg text-muted-foreground font-medium tracking-tight">No recipes found.</p>
                                    <p className="text-sm text-muted-foreground/60 max-w-[200px]">Create your first recipe to get started!</p>
                                </div>
                            ) : null}
                            {
                                recipes.data?.map((recipe: RecipeInterface) => (
                                    <RecipeCard
                                        key={recipe.id}
                                        recipe={recipe}
                                        viewRecipe={() => recipe.id && viewRecipe(recipe.id)}
                                    />
                                ))
                            }
                            {loading.fetching && recipes.data?.length > 0 && (
                                <div className="flex justify-center py-4">
                                    <Loader2 className="w-6 h-6 text-primary animate-spin" />
                                </div>
                            )}
                        </div>
                    </ResizablePanel>
                    <ResizableHandle />
                    
                    {isAddRecipeVisible ? (
                        <AddRecipe recipe={recipe} setRecipe={setRecipe} />
                    ) : viewRecipeVisible ? (
                        <ViewRecipe recipe={recipe} />
                    ) : (
                        <ResizablePanel defaultSize={60} className="relative bg-muted/5 flex items-center justify-center h-[calc(100vh-4rem)] overflow-hidden">
                            {/* Subtle Background Elements */}
                            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
                            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />
                            
                            <div className="text-center space-y-6 max-w-md px-6 relative z-10 animate-fade-in-up">
                                <div className="mx-auto w-28 h-28 bg-linear-to-tr from-primary/10 to-transparent rounded-full flex items-center justify-center shadow-xl border border-primary/10 backdrop-blur-sm relative group">
                                    <div className="absolute inset-0 rounded-full border border-primary/20 animate-spin-slow opacity-50" />
                                    <ChefHat className="w-14 h-14 text-primary/60 group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-3xl font-black tracking-tight bg-clip-text text-transparent bg-linear-to-br from-foreground to-foreground/60">Your Culinary Canvas</h3>
                                    <p className="text-muted-foreground text-base leading-relaxed font-light">
                                        Select a recipe from the list to view its details, or click the <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 mx-1 align-sub"><Plus className="w-3 h-3 text-primary" /></span> icon above to create a new masterpiece.
                                    </p>
                                </div>
                            </div>
                        </ResizablePanel>
                    )}
                </ResizablePanelGroup>
            </SidebarInset>
        </SidebarProvider >
    )
}

export default Dashboard