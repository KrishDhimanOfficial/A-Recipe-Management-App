import {
    Popover,
    PopoverTrigger,
    PopoverContent,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Command, CommandGroup, CommandItem } from "@/components/ui/command"
import { Checkbox } from "@/components/ui/checkbox"
import { ChevronsUpDown } from "lucide-react"

export function CategoryMultiSelect({ categories, recipe, setRecipe }: any) {

    const toggleCategory = (id: string) => {
        setRecipe((prev: any) => {
            const currentIds = prev.categoryIds || []
            const exists = currentIds.includes(id)
            return {
                ...prev,
                categoryIds: exists
                    ? currentIds.filter((c: any) => c !== id)
                    : [...currentIds, id]
            }
        })
    }

    return (
        <Popover  >
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    className="w-full justify-between"
                >
                    {recipe.categoryIds?.length > 0
                        ? `${recipe.categoryIds.length} selected`
                        : "Select categories"}
                    <ChevronsUpDown className="h-4 w-4 opacity-50" />
                </Button>
            </PopoverTrigger>

            <PopoverContent className="w-52 p-0">
                <Command>
                    <CommandGroup>
                        {categories.map((cat: any) => (
                            <CommandItem
                                key={cat.id}
                                onSelect={() => toggleCategory(cat.id)}
                                className="flex items-center gap-2 cursor-pointer"
                            >
                                <Checkbox checked={recipe.categoryIds?.includes(cat.id) ?? false} />
                                {cat.name}
                            </CommandItem>
                        ))}
                    </CommandGroup>
                </Command>
            </PopoverContent>
        </Popover>
    )
}