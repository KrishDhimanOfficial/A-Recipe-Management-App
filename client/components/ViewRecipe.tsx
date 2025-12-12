'use client'
import {
    ResizableHandle,
    ResizablePanel,
} from "@/components/ui/resizable"
import { Label } from './ui/label';
import { RecipeInterface } from "@/hooks/useRecipemanager";

const ViewRecipe = ({ recipe }: { recipe: RecipeInterface }) => {
    return (
        <>
            <ResizablePanel defaultSize={50}>
                <div className='p-4 overflow-scroll'>
                    <div className='flex-col'>
                        <div className='flex gap-2 mb-10'>
                            <Label className='text-primary w-40 uppercase' htmlFor='title'>Title</Label>
                            <span>{recipe.title}</span>
                        </div>
                        <div className='flex gap-2 mb-10'>
                            <Label className='text-primary w-40 uppercase' htmlFor='category'>Category</Label>
                            <span>{recipe.categories?.map((cat: any) => cat.name).join(', ')}</span>
                        </div>
                        <div className='flex gap-2 mb-10'>
                            <Label className='text-primary w-40 uppercase' htmlFor='source'>Source</Label>
                            <span>{recipe.source}</span>
                        </div>
                        <div className='flex gap-2 mb-10'>
                            <Label className='text-primary w-40 uppercase' htmlFor='servings'>Servings</Label>
                            <span>{recipe.servings}</span>
                        </div>
                        <div className='flex gap-2 mb-10'>
                            <Label className='text-primary w-40 uppercase' htmlFor='prep'>Prep Time</Label>
                            <span>{recipe.prepTime} Mins</span>
                        </div>
                        <div className='flex gap-2 mb-10'>
                            <Label className='text-primary w-40 uppercase' htmlFor='cook'>Cook Time</Label>
                            <span>{recipe.cookTime} Mins</span>
                        </div>
                        <div className='flex gap-2 mb-10'>
                            <Label className='text-primary w-40 uppercase' htmlFor='total'>Total Time</Label>
                            <span>{recipe.totalTime} Mins</span>
                        </div>
                        <div className='flex gap-2 mb-10'>
                            <Label className='text-primary w-40 uppercase' htmlFor='desc'>Description</Label>
                            <span>{recipe.desc}</span>
                        </div>
                        <div className='flex gap-2 mb-10'>
                            <Label className='text-primary w-40 uppercase' htmlFor='instructions'>Instructions</Label>
                            <span style={{ whiteSpace: "pre-wrap" }}>{recipe.instructions}</span>
                        </div>
                        <div className='flex gap-2 mb-10'>
                            <Label className='text-primary w-40 uppercase' htmlFor='note'>Notes</Label>
                            <span style={{ whiteSpace: "pre-wrap" }}>{recipe.note}</span>
                        </div>
                        <div className='flex gap-2 mb-10'>
                            <Label className='text-primary w-40 uppercase' htmlFor='instructions'>Nutrition</Label>
                            <span style={{ whiteSpace: "pre-wrap" }}>{recipe.nutrition}</span>
                        </div>
                    </div>
                </div>
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize={25}>

                <div className='flex flex-wrap gap-1 my-2 p-2'>
                    {Array.isArray(recipe.images) && recipe.images.map((img: string, i: number) => (
                        <img
                            key={i}
                            src={`http://localhost:8000/${img}`}
                            alt={`preview-${i}`}
                            style={{ width: "80px", height: "80px", objectFit: "cover" }}
                        />
                    ))}
                </div>

                <div className='flex-col gap-2 my-2 p-2'>
                    <Label className='text-primary w-40 uppercase mb-10' htmlFor='ingredients'>Ingredients</Label>
                    <span>{recipe.ingredients}</span>
                </div>
            </ResizablePanel>
        </>
    )
}

export default ViewRecipe