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
import { Camera, ImagePlus, Trash2, Clock, Utensils, BookOpen } from 'lucide-react';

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
        <ResizablePanel defaultSize={60} className="bg-background">
            <div className='h-[calc(100vh-4rem)] overflow-y-auto'>
                {/* Header */}
                <div className="px-8 pt-8 pb-6 border-b border-border/50 bg-muted/10">
                    <h2 className="text-3xl font-black tracking-tight text-foreground">
                        {recipe.id ? "Edit Recipe" : "Create New Recipe"}
                    </h2>
                    <p className="text-muted-foreground mt-2">Fill in the details below to save your culinary masterpiece.</p>
                </div>

                <div className='p-8 grid grid-cols-1 lg:grid-cols-3 gap-10'>
                    {/* Main Details */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="space-y-6 bg-card p-6 rounded-2xl border border-border/50 shadow-sm">
                            <h3 className="text-xl font-bold flex items-center"><Utensils className="w-5 h-5 mr-2 text-primary"/> Basic Info</h3>
                            
                            <div className='space-y-2'>
                                <Label className='text-muted-foreground uppercase text-xs font-bold tracking-wider' htmlFor='title'>Recipe Title</Label>
                                <Input type="text" id='title' placeholder="e.g. Grandma's Apple Pie" value={recipe.title || ''} onChange={(e) => setRecipe((prev) => ({ ...prev, title: e.target.value }))} className='h-12 bg-muted/50 border-border/50 focus-visible:ring-primary/30 text-lg transition-all' />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label className="text-muted-foreground uppercase text-xs font-bold tracking-wider">Category</Label>
                                    <div className="bg-muted/50 rounded-md border border-border/50">
                                        <CategoryMultiSelect categories={categories} recipe={recipe} setRecipe={setRecipe} />
                                    </div>
                                </div>
                                <div className='space-y-2'>
                                    <Label className='text-muted-foreground uppercase text-xs font-bold tracking-wider' htmlFor='source'>Source / Author</Label>
                                    <div className="relative">
                                        <BookOpen className="absolute left-3 top-3.5 w-5 h-5 text-muted-foreground/50" />
                                        <Input type="text" id='source' placeholder="Where is this from?" value={recipe.source || ''} onChange={(e) => setRecipe((prev) => ({ ...prev, source: e.target.value }))} className='h-12 pl-10 bg-muted/50 border-border/50 focus-visible:ring-primary/30 transition-all' />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6 bg-card p-6 rounded-2xl border border-border/50 shadow-sm">
                            <h3 className="text-xl font-bold flex items-center"><Clock className="w-5 h-5 mr-2 text-orange-500"/> Time & Yield</h3>
                            
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className='space-y-2'>
                                    <Label className='text-muted-foreground uppercase text-xs font-bold tracking-wider' htmlFor='servings'>Servings</Label>
                                    <Input type="text" id='servings' placeholder="e.g. 4" value={recipe.servings || ''} onChange={(e) => setRecipe((prev) => ({ ...prev, servings: e.target.value }))} className='h-12 bg-muted/50 border-border/50 text-center font-medium' />
                                </div>
                                <div className='space-y-2'>
                                    <Label className='text-muted-foreground uppercase text-xs font-bold tracking-wider' htmlFor='prep'>Prep (Mins)</Label>
                                    <Input type="text" id='prep' placeholder="15" value={recipe.prepTime || ''} onChange={(e) => setRecipe((prev) => ({ ...prev, prepTime: e.target.value }))} className='h-12 bg-muted/50 border-border/50 text-center font-medium' />
                                </div>
                                <div className='space-y-2'>
                                    <Label className='text-muted-foreground uppercase text-xs font-bold tracking-wider' htmlFor='cook'>Cook (Mins)</Label>
                                    <Input type="text" id='cook' placeholder="30" value={recipe.cookTime || ''} onChange={(e) => setRecipe((prev) => ({ ...prev, cookTime: e.target.value }))} className='h-12 bg-muted/50 border-border/50 text-center font-medium' />
                                </div>
                                <div className='space-y-2'>
                                    <Label className='text-primary/80 uppercase text-xs font-bold tracking-wider' htmlFor='total'>Total (Mins)</Label>
                                    <Input type="text" id='total' placeholder="45" value={recipe.totalTime || ''} onChange={(e) => setRecipe((prev) => ({ ...prev, totalTime: e.target.value }))} className='h-12 bg-primary/5 border-primary/20 text-center font-bold text-primary focus-visible:ring-primary/30' />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className='space-y-2'>
                                <Label className='text-muted-foreground uppercase text-xs font-bold tracking-wider ml-1' htmlFor='desc'>Description</Label>
                                <Textarea placeholder="A brief description of this dish..." onChange={(e) => setRecipe((prev) => ({ ...prev, desc: e.target.value }))} value={recipe.desc || ''} className='min-h-[100px] bg-muted/30 border-border/50 text-base resize-y' id='desc' />
                            </div>
                            <div className='space-y-2'>
                                <Label className='text-muted-foreground uppercase text-xs font-bold tracking-wider ml-1' htmlFor='instructions'>Instructions</Label>
                                <Textarea placeholder="1. Preheat the oven..." onChange={(e) => setRecipe((prev) => ({ ...prev, instructions: e.target.value }))} value={recipe.instructions || ''} className='min-h-[250px] bg-muted/30 border-border/50 text-base resize-y' id='instructions' />
                            </div>
                            <div className='space-y-2'>
                                <Label className='text-muted-foreground uppercase text-xs font-bold tracking-wider ml-1' htmlFor='note'>Chef's Notes</Label>
                                <Textarea placeholder="Any extra tips?" onChange={(e) => setRecipe((prev) => ({ ...prev, note: e.target.value }))} value={recipe.note || ''} className='min-h-[100px] bg-amber-500/5 border-amber-500/20 text-base resize-y' id='note' />
                            </div>
                        </div>
                    </div>

                    {/* Side Details (Media, Ingredients) */}
                    <div className="space-y-8">
                        {/* Image Upload Dropzone */}
                        <div className="space-y-3">
                            <Label className='text-muted-foreground uppercase text-xs font-bold tracking-wider ml-1'>Recipe Images</Label>
                            <label htmlFor="file" className="relative flex flex-col items-center justify-center w-full h-48 bg-muted/30 border-2 border-border/60 border-dashed rounded-2xl cursor-pointer hover:bg-muted/50 hover:border-primary/50 transition-all group overflow-hidden">
                                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="flex flex-col items-center justify-center pt-5 pb-6 relative z-10">
                                    <div className="w-12 h-12 mb-3 bg-background rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:text-primary transition-all">
                                        <ImagePlus className="w-6 h-6 text-muted-foreground group-hover:text-primary" />
                                    </div>
                                    <p className="mb-2 text-sm text-muted-foreground font-medium"><span className="text-primary font-bold">Click to upload</span> or drag and drop</p>
                                    <p className="text-xs text-muted-foreground/70">PNG, JPG or WEBP (MAX. 800x400px)</p>
                                </div>
                                <Input type="file" id="file" multiple accept='image/*' className="hidden" onChange={(e) => {
                                    handleChange(e)
                                    setRecipe((prev: any) => ({ ...prev, images: e.target.files }))
                                }} />
                            </label>

                            {images.length > 0 && (
                                <div className='flex flex-wrap gap-3 mt-4'>
                                    {images.map((src: string, i) => (
                                        <div key={i} className="relative group rounded-xl overflow-hidden shadow-sm border border-border/50">
                                            <img
                                                src={src}
                                                alt={`preview-${i}`}
                                                className="w-20 h-20 object-cover"
                                            />
                                            <div 
                                                onClick={() => recipe.id ? removeServerImage(recipe.id, src) : handleRemoveImage(i)}
                                                className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                                            >
                                                <Trash2 className="w-6 h-6 text-red-400 hover:text-red-500 hover:scale-110 transition-transform" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className='space-y-3'>
                            <Label className='text-muted-foreground uppercase text-xs font-bold tracking-wider ml-1' htmlFor='ingredients'>Ingredients</Label>
                            <Textarea placeholder="- 2 cups Flour&#10;- 1 tsp Salt" value={recipe.ingredients || ''} onChange={(e) => setRecipe((prev) => ({ ...prev, ingredients: e.target.value }))} className='min-h-[300px] bg-secondary/10 border-border/50 shadow-inner resize-y text-base' id='ingredients' />
                        </div>

                        <div className='space-y-3'>
                            <Label className='text-muted-foreground uppercase text-xs font-bold tracking-wider ml-1' htmlFor='nutrition'>Nutrition Info</Label>
                            <Textarea placeholder="Calories: 350&#10;Protein: 12g" onChange={(e) => setRecipe((prev) => ({ ...prev, nutrition: e.target.value }))} value={recipe.nutrition || ''} className='min-h-[150px] bg-muted/30 border-border/50 text-base' id='nutrition' />
                        </div>
                    </div>
                </div>
            </div>
        </ResizablePanel>
    )
}

export default AddRecipe