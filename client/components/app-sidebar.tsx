import * as React from "react"
import { ChevronRight, ChefHat, Clock1, HeartIcon, TagIcon, } from "lucide-react"
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
    SidebarFooter
} from "@/components/ui/sidebar"
import Link from "next/link"
import { Button } from "./ui/button"
import { signOut } from "next-auth/react"
import { useRecipeManager } from "@/hooks/useRecipemanager"


interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
    setrecipeId: (id: string) => void
    setViewRecipeVisible: (visible: boolean) => void
    viewRecipe: (id: string) => void
}

export function AppSidebar({ viewRecipe, setrecipeId, setViewRecipeVisible, ...props }: AppSidebarProps) {
    const { lastestRecipes } = useRecipeManager()

    const data = {
        navMain: [
            {
                title: 'Most Recent',
                icon: <Clock1 className="size-4 me-2" color="#ff6900" />,
                url: "#",
                items: lastestRecipes,
            },
            // {
            //     title: 'Favorites',
            //     icon: <HeartIcon className="size-4" color="#ff6900" />,
            //     url: "#",
            // },
        ],

    }

    return (
        <Sidebar {...props}>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" className="hover:bg-primary/5 transition-colors">
                            <div className="bg-linear-to-br from-primary to-primary/60 text-primary-foreground flex aspect-square size-10 items-center justify-center rounded-xl shadow-sm border border-primary/20">
                                <ChefHat className="size-5" />
                            </div>
                            <div className="grid flex-1 text-left text-sm leading-tight ml-1">
                                <span className="truncate font-black text-lg tracking-tight text-foreground">DishDesk</span>
                                <span className="truncate text-xs text-muted-foreground font-medium">Recipe Management App</span>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent className="gap-0">
                {/* We create a collapsible SidebarGroup for each parent. */}
                {data.navMain?.map((item) => (
                    <Collapsible
                        key={item.title}
                        title={item.title}
                        defaultOpen
                        className="group/collapsible"
                    >
                        <SidebarGroup className="py-0">
                            {
                                !item.items && (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton asChild>
                                            <Link href={item.url} >{item.icon} {item.title}</Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                )
                            }

                            {
                                item.items && item.items?.length > 0 && (
                                    <>
                                        <SidebarGroupLabel
                                            asChild
                                            className="group/label text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-sm"
                                        >
                                            <CollapsibleTrigger>
                                                {item.icon}  {item.title}{" "}
                                                <ChevronRight className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                                            </CollapsibleTrigger>
                                        </SidebarGroupLabel>
                                        <CollapsibleContent>
                                            <SidebarGroupContent>
                                                <SidebarMenu>
                                                    {item.items?.map((item: any) => (
                                                        <SidebarMenuItem key={item.title} className="ms-3">
                                                            <SidebarMenuButton asChild>
                                                                <p className="cursor-pointer" onClick={() => viewRecipe(item.url)} >{item.title}</p>
                                                            </SidebarMenuButton>
                                                        </SidebarMenuItem>
                                                    ))}
                                                </SidebarMenu>
                                            </SidebarGroupContent>
                                        </CollapsibleContent>
                                    </>
                                )
                            }
                        </SidebarGroup>
                    </Collapsible>
                ))}
            </SidebarContent>
            <SidebarRail />
            <SidebarFooter className="p-4">
                <Button
                    onClick={() => signOut()}
                    variant="ghost"
                    className="w-full justify-center bg-red-500/10 text-red-500 hover:bg-red-500/20 hover:text-red-600 font-medium tracking-wide transition-all rounded-xl">
                    Logout
                </Button>
            </SidebarFooter>
        </Sidebar>
    )
}