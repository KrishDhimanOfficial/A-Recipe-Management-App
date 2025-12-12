'use client'
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    ResizableHandle,
    ResizablePanel,
} from "@/components/ui/resizable"
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import Fetch from '@/hooks/Fetch';
import { RecipeInterface, useRecipeManager } from '@/hooks/useRecipemanager';
import { CategoryMultiSelect } from './CategoryMultiSelect';

interface Category {
    id: string;
    name: string;
}

interface AddRecipeProps {
    setRecipe: Dispatch<SetStateAction<RecipeInterface>>
    recipe: RecipeInterface
}

const AddRecipe = ({ setRecipe, recipe }: AddRecipeProps) => {
    const { handleRemoveUploadImage } = useRecipeManager()
    const [categories, setcategories] = useState([])
    const [images, setImages] = useState<Array<string>>([])

    const handleChange = (e: any) => {
        const files = Array.from(e.target.files)
        const previews = files.map((file: any) => URL.createObjectURL(file))
        setImages((prev) => [...prev, ...previews])
    }

    const removeServerImage = async (id: string, src: string) => {
        const image = await handleRemoveUploadImage(id, src)
        setImages((prev) => prev.filter((img) => img !== image))
        setRecipe((prev) => ({ ...prev, images: prev.images?.filter((img) => img !== image) }))
        return
    }

    const handleRemoveImage = (index: number) => {
        const newImages = [...images]
        newImages.splice(index, 1)
        setImages(newImages)
    }

    useEffect(() => {
        const fetchCategories = async () => {
            const res = await Fetch.get('/categories')
            setcategories(res.data)
        }

        fetchCategories()

        return () => {
            setcategories([])
        }
    }, [])

    useEffect(() => {
        Array.isArray(recipe.images) && setImages(recipe.images.map(img => `http://localhost:8000/${img}`))
    }, [recipe, setRecipe, handleRemoveUploadImage])
    return (
        <>
            <ResizablePanel defaultSize={50}>
                <div className='p-4'>
                    <div className='flex-col'>
                        <div className='flex gap-2 mb-2'>
                            <Label className='text-primary w-40 uppercase' htmlFor='title'>Title</Label>
                            <Input type="text" id='title' value={recipe.title} onChange={(e) => setRecipe((prev) => ({ ...prev, title: e.target.value }))} className='shadow-none' />
                        </div>
                        <div className="flex items-center gap-4 mb-2">
                            <Label className="text-primary uppercase w-28">
                                Category
                            </Label>

                            <div className="flex-1">
                                <CategoryMultiSelect
                                    categories={categories}
                                    recipe={recipe}
                                    setRecipe={setRecipe}
                                />
                            </div>
                        </div>
                        <div className='flex gap-2 mb-2'>
                            <Label className='text-primary w-40 uppercase' htmlFor='source'>Source</Label>
                            <Input type="text" id='source' value={recipe.source} onChange={(e) => setRecipe((prev) => ({ ...prev, source: e.target.value }))} className=' shadow-none' />
                        </div>
                        <div className='flex gap-2 mb-2'>
                            <Label className='text-primary w-40 uppercase' htmlFor='servings'>Servings</Label>
                            <Input type="text" id='servings' value={recipe.servings} onChange={(e) => setRecipe((prev) => ({ ...prev, servings: e.target.value }))} className=' shadow-none' />
                        </div>
                        <div className='flex gap-2 mb-2'>
                            <Label className='text-primary w-40 uppercase' htmlFor='prep'>Prep Time</Label>
                            <Input type="text" id='prep' value={recipe.prepTime} onChange={(e) => setRecipe((prev) => ({ ...prev, prepTime: e.target.value }))} className=' shadow-none' />
                        </div>
                        <div className='flex gap-2 mb-2'>
                            <Label className='text-primary w-40 uppercase' htmlFor='cook'>Cook Time</Label>
                            <Input type="text" id='cook' value={recipe.cookTime} onChange={(e) => setRecipe((prev) => ({ ...prev, cookTime: e.target.value }))} className=' shadow-none' />
                        </div>
                        <div className='flex gap-2 mb-2'>
                            <Label className='text-primary w-40 uppercase' htmlFor='total'>Total Time</Label>
                            <Input type="text" id='total' value={recipe.totalTime} onChange={(e) => setRecipe((prev) => ({ ...prev, totalTime: e.target.value }))} className=' shadow-none' />
                        </div>
                        <div className='flex gap-2 mb-2'>
                            <Label className='text-primary w-40 uppercase' htmlFor='desc'>Description</Label>
                            <Textarea onChange={(e) => setRecipe((prev) => ({ ...prev, desc: e.target.value }))} value={recipe.desc} className=' shadow-none' id='desc' />
                        </div>
                        <div className='flex gap-2 mb-2'>
                            <Label className='text-primary w-40 uppercase' htmlFor='instructions'>Instructions</Label>
                            <Textarea onChange={(e) => setRecipe((prev) => ({ ...prev, instructions: e.target.value }))} value={recipe.instructions} className=' shadow-none' id='instructions' />
                        </div>
                        <div className='flex gap-2 mb-2'>
                            <Label className='text-primary w-40 uppercase' htmlFor='note'>Notes</Label>
                            <Textarea onChange={(e) => setRecipe((prev) => ({ ...prev, note: e.target.value }))} value={recipe.note} className=' shadow-none' id='note' />
                        </div>
                        <div className='flex gap-2 mb-2'>
                            <Label className='text-primary w-40 uppercase' htmlFor='instructions'>Nutrition</Label>
                            <Textarea onChange={(e) => setRecipe((prev) => ({ ...prev, nutrition: e.target.value }))} value={recipe.nutrition} className=' shadow-none' id='instructions' />
                        </div>
                    </div>
                </div>
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize={25}>

                <label className='custum-file-upload' htmlFor="file">
                    <div className="icon">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="" viewBox="0 0 24 24">
                            <g strokeWidth="0" id="SVGRepo_bgCarrier"></g>
                            <g strokeLinejoin="round" strokeLinecap="round" id="SVGRepo_tracerCarrier"></g>
                            <g id="SVGRepo_iconCarrier">
                                <path fill="" d="M10 1C9.73478 1 9.48043 1.10536 9.29289 1.29289L3.29289 7.29289C3.10536 7.48043 3 7.73478 3 8V20C3 21.6569 4.34315 23 6 23H7C7.55228 23 8 22.5523 8 22C8 21.4477 7.55228 21 7 21H6C5.44772 21 5 20.5523 5 20V9H10C10.5523 9 11 8.55228 11 8V3H18C18.5523 3 19 3.44772 19 4V9C19 9.55228 19.4477 10 20 10C20.5523 10 21 9.55228 21 9V4C21 2.34315 19.6569 1 18 1H10ZM9 7H6.41421L9 4.41421V7ZM14 15.5C14 14.1193 15.1193 13 16.5 13C17.8807 13 19 14.1193 19 15.5V16V17H20C21.1046 17 22 17.8954 22 19C22 20.1046 21.1046 21 20 21H13C11.8954 21 11 20.1046 11 19C11 17.8954 11.8954 17 13 17H14V16V15.5ZM16.5 11C14.142 11 12.2076 12.8136 12.0156 15.122C10.2825 15.5606 9 17.1305 9 19C9 21.2091 10.7909 23 13 23H20C22.2091 23 24 21.2091 24 19C24 17.1305 22.7175 15.5606 20.9844 15.122C20.7924 12.8136 18.858 11 16.5 11Z" clipRule="evenodd" fillRule="evenodd">
                                </path>
                            </g>
                        </svg>
                    </div>
                    <div className="text">
                        <span>Click to upload image</span>
                    </div>
                    <Input type="file" id="file" multiple accept='image/*' onChange={(e) => {
                        handleChange(e)
                        setRecipe((prev: any) => ({ ...prev, images: e.target.files }))
                    }} />
                </label>

                <div className='flex flex-wrap gap-1 my-2 p-2'>
                    {images.map((src: string, i) => (
                        <img
                            key={i}
                            src={src}
                            alt={`preview-${i}`}
                            onClick={() => recipe.id ? removeServerImage(recipe.id, src) : handleRemoveImage(i)}
                            className="cursor-pointer w-20 h-20 object-cover transition-all hover:-translate-y-1 hover:border-2 hover:border-red-500 hover:border-dashed rounded"
                        />

                    ))}
                </div>

                <div className='flex-col gap-2 my-2 p-2'>
                    <Label className='text-primary w-40 uppercase mb-2' htmlFor='ingredients'>Ingredients</Label>
                    <Textarea value={recipe.ingredients} onChange={(e) => setRecipe((prev) => ({ ...prev, ingredients: e.target.value }))} className='shadow-none' id='ingredients' />
                </div>
            </ResizablePanel>
        </>
    )
}

export default AddRecipe