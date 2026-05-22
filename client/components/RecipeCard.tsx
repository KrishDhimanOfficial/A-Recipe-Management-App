import Image from 'next/image';
import React from 'react';
import demoImage from '../public/images/image.png'
import { Clock, Tag, Book, Trash } from 'lucide-react';
import { Separator } from "@/components/ui/separator"
import { RecipeInterface } from '../hooks/useRecipemanager';
import { Button } from './ui/button';

interface RecipeCardProps {
    viewRecipe: () => void
    recipe: RecipeInterface
}

const RecipeCard = ({ viewRecipe, recipe }: RecipeCardProps) => {

    return (
        <div
            onClick={viewRecipe}
            className="w-full cursor-pointer mb-4 p-4 rounded-xl border border-border/40 bg-card hover:bg-accent/10 hover:shadow-lg hover:border-primary/30 transition-all duration-300 group"
        >
            <div className="w-full flex items-center gap-5">
                <div className='shrink-0 overflow-hidden rounded-lg shadow-sm border border-border/50 relative'>
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors z-10" />
                    <Image
                        src={recipe.images && recipe.images?.length > 0
                            ? `http://localhost:8000/${recipe?.images[0]}`
                            : demoImage
                        }
                        alt='image'
                        width={120}
                        height={120}
                        className="object-cover w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] group-hover:scale-110 transition-transform duration-500"
                    />
                </div>

                <div className="w-full flex flex-col justify-center">
                    <h1 className='text-xl font-bold tracking-tight mb-2 group-hover:text-primary transition-colors line-clamp-1'>{recipe.title}</h1>

                    <div className="flex flex-wrap gap-3 items-center text-xs sm:text-sm text-muted-foreground mt-1">
                        {recipe.totalTime && (
                            <div className='flex gap-1.5 items-center bg-secondary/50 px-2.5 py-1 rounded-full text-foreground/80 font-medium'>
                                <Clock size={14} className="text-primary/70" /> {recipe.totalTime} min
                            </div>
                        )}

                        {recipe.categories && recipe.categories.length > 0 && (
                            <div className='flex gap-1.5 items-center bg-primary/10 px-2.5 py-1 rounded-full text-primary font-medium'>
                                <Tag size={14} /> 
                                <span className="line-clamp-1 max-w-[120px]">
                                    {recipe.categories.map((category: any) => category.name).join(', ')}
                                </span>
                            </div>
                        )}

                        {recipe.source && (
                            <div className='flex gap-1.5 items-center bg-secondary/50 px-2.5 py-1 rounded-full text-foreground/80 font-medium'>
                                <Book size={14} className="text-primary/70" /> 
                                <span className="line-clamp-1 max-w-[120px]">{recipe.source}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>

    )
}

export default RecipeCard