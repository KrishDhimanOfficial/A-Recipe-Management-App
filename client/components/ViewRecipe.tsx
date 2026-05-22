'use client'
import {
    ResizableHandle,
    ResizablePanel,
} from "@/components/ui/resizable"
import { Label } from './ui/label';
import { RecipeInterface } from "@/hooks/useRecipemanager";

import { Clock, Users, Flame, BookOpen, Utensils, Tag } from "lucide-react";
import { Badge } from "./ui/badge";

const ViewRecipe = ({ recipe }: { recipe: RecipeInterface }) => {
    return (
        <ResizablePanel defaultSize={60} className="bg-background">
            <div className='h-[calc(100vh-4rem)] overflow-y-auto'>
                {/* Hero Header Area */}
                <div className="relative border-b border-border/50 bg-muted/20">
                    {/* Images Grid */}
                    {recipe.images && recipe.images.length > 0 ? (
                        <div className="flex gap-2 p-4 overflow-x-auto snap-x hide-scrollbar">
                            {recipe.images.map((img: string, i: number) => (
                                <img
                                    key={i}
                                    src={`http://localhost:8000/${img}`}
                                    alt={`preview-${i}`}
                                    className="w-64 h-48 object-cover rounded-xl shadow-sm border border-border/50 snap-center shrink-0"
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="h-48 flex items-center justify-center bg-linear-to-br from-muted to-muted/50">
                            <Utensils className="w-12 h-12 text-muted-foreground/30" />
                        </div>
                    )}

                    {/* Title and Badges */}
                    <div className="px-8 pb-8 pt-4">
                        <div className="flex flex-wrap gap-2 mb-4">
                            {recipe.categories?.map((cat: any) => (
                                <Badge key={cat.id || cat.name} variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-transparent">
                                    <Tag className="w-3 h-3 mr-1" /> {cat.name}
                                </Badge>
                            ))}
                            {recipe.source && (
                                <Badge variant="outline" className="text-muted-foreground">
                                    <BookOpen className="w-3 h-3 mr-1" /> {recipe.source}
                                </Badge>
                            )}
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground mb-4 leading-tight">
                            {recipe.title}
                        </h1>
                        {recipe.desc && (
                            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
                                {recipe.desc}
                            </p>
                        )}
                    </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 border-b border-border/50 bg-background">
                    <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-secondary/30 border border-border/50">
                        <Users className="w-6 h-6 text-blue-500 mb-2" />
                        <span className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Servings</span>
                        <span className="text-xl font-bold text-foreground mt-1">{recipe.servings || '-'}</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-secondary/30 border border-border/50">
                        <Clock className="w-6 h-6 text-orange-500 mb-2" />
                        <span className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Prep</span>
                        <span className="text-xl font-bold text-foreground mt-1">{recipe.prepTime ? `${recipe.prepTime}m` : '-'}</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-secondary/30 border border-border/50">
                        <Flame className="w-6 h-6 text-red-500 mb-2" />
                        <span className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Cook</span>
                        <span className="text-xl font-bold text-foreground mt-1">{recipe.cookTime ? `${recipe.cookTime}m` : '-'}</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-primary/5 border border-primary/10">
                        <Clock className="w-6 h-6 text-primary mb-2" />
                        <span className="text-sm text-primary/80 uppercase tracking-wider font-semibold">Total</span>
                        <span className="text-xl font-bold text-primary mt-1">{recipe.totalTime ? `${recipe.totalTime}m` : '-'}</span>
                    </div>
                </div>

                {/* Content Layout */}
                <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-12">
                    
                    {/* Left Column: Ingredients & Nutrition */}
                    <div className="md:col-span-1 space-y-8">
                        {recipe.ingredients && (
                            <div className="p-6 rounded-2xl bg-secondary/20 border border-border/50 shadow-sm">
                                <h3 className="text-xl font-bold tracking-tight mb-4 flex items-center">
                                    <Utensils className="w-5 h-5 mr-2 text-primary" /> Ingredients
                                </h3>
                                <div className="text-foreground/80 leading-relaxed space-y-2 whitespace-pre-wrap font-medium">
                                    {recipe.ingredients}
                                </div>
                            </div>
                        )}
                        
                        {recipe.nutrition && (
                            <div className="p-6 rounded-2xl bg-muted/30 border border-border/50">
                                <h3 className="text-lg font-bold tracking-tight mb-3">Nutrition</h3>
                                <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                                    {recipe.nutrition}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Instructions & Notes */}
                    <div className="md:col-span-2 space-y-10">
                        {recipe.instructions && (
                            <div>
                                <h3 className="text-2xl font-bold tracking-tight mb-6">Instructions</h3>
                                <div className="text-lg text-foreground/90 leading-loose whitespace-pre-wrap">
                                    {recipe.instructions}
                                </div>
                            </div>
                        )}

                        {recipe.note && (
                            <div className="p-6 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-900 dark:text-amber-200">
                                <h4 className="font-bold flex items-center mb-2">
                                    <BookOpen className="w-4 h-4 mr-2" /> Chef's Note
                                </h4>
                                <p className="leading-relaxed whitespace-pre-wrap text-sm md:text-base">
                                    {recipe.note}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </ResizablePanel>
    )
}

export default ViewRecipe