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
                        <SidebarMenuButton size="lg">
                            <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                                <ChefHat className="size-4" />
                            </div>
                            <div className="grid flex-1 text-left text-sm leading-tight">
                                <span className="truncate font-medium uppercase">DishDesk</span>
                                <span className="truncate text-xs">Recipe Management App</span>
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
            <SidebarFooter>
                <Button
                    onClick={() => signOut()}
                    className="w-50 my-3 mx-auto cursor-pointer">
                    Logout
                </Button>
            </SidebarFooter>
        </Sidebar>
    )
}