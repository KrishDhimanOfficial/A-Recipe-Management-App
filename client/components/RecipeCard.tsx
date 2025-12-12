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
            className="w-full cursor-pointer mb-2 py-2"
        >
            <div className="w-full flex items-center gap-4">
                <div className='ps-3'>
                    <Image
                        src={recipe.images && recipe.images?.length > 0
                            ? `http://localhost:8000/${recipe?.images[0]}`
                            : demoImage
                        }
                        alt='image'
                        width={100}
                        height={100}
                    />
                </div>

                <div className="w-full">
                    <h1 className='mb-3'>{recipe.title}</h1>

                    <div className="flex flex-wrap gap-2 items-center text-sm">
                        <div className='flex gap-1 items-center'>
                            <Clock size={16} /> {recipe.totalTime} min
                        </div>

                        <Separator orientation="vertical" />

                        <div className='flex gap-1 items-center'>
                            <Tag size={16} /> {
                                recipe.categories && recipe.categories?.map((category: any) => category.name).join(', ')
                            }
                        </div>

                        <Separator orientation="vertical" />

                        <div className='flex gap-1 items-center'>
                            <Book size={16} /> {recipe.source}
                        </div>
                    </div>
                </div>
            </div>
            <Separator className="my-2 w-full" />
        </div>

    )
}

export default RecipeCard