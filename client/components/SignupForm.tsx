"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { signIn, } from "next-auth/react"
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import Link from "next/link"
import signupImage from "../public/images/recipe.jpg";
import { useState } from "react"
import Notify from "@/hooks/Notify"
import Fetch from "@/hooks/Fetch"

function isValidEmail(email: string) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email)
}

export function SignupForm({
    className,
    ...props
}: React.ComponentProps<"div">) {
    const [values, setValues] = useState({ name: "", email: "", password: "", confirmPassword: "" })

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!values.email || !values.password || !values.confirmPassword) {
            Notify({ success: false, message: "Please fill in all fields" })
            return
        }

        if (!isValidEmail(values.email)) {
            Notify({ success: false, message: "Please enter a valid email" })
            return
        }

        if (values.password !== values.confirmPassword) {
            Notify({ success: false, message: "Passwords don't match" })
            return
        }

        const res = await Fetch.post('/user', { name: values.name, email: values.email, password: values.password }, {}, { withCredentials: false })
        if (res.success) {
            signIn('credentials', {
                email: values.email,
                password: values.password,
                redirect: true,
                callbackUrl: '/dashboard'
            })
        }
        Notify(res)
    }

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card className="overflow-hidden p-0">
                <CardContent className="grid p-0 md:grid-cols-2">
                    <form className="p-6 md:p-8" onSubmit={handleSubmit}>
                        <FieldGroup>
                            <div className="flex flex-col items-center gap-2 text-center">
                                <h1 className="text-2xl font-bold">Create your account</h1>
                                <p className="text-muted-foreground text-sm text-balance">
                                    Enter your email below to create your account
                                </p>
                            </div>
                            <Field>
                                <FieldLabel htmlFor="name">Name</FieldLabel>
                                <Input
                                    id="name"
                                    type="text"
                                    placeholder="joe"
                                    onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value.trim() }))}
                                    required
                                />
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="email">Email</FieldLabel>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="m@example.com"
                                    onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value.trim() }))}
                                    required
                                />
                                <FieldDescription>
                                    We&apos;ll use this to contact you. We will not share your
                                    email with anyone else.
                                </FieldDescription>
                            </Field>
                            <Field>
                                <Field className="grid grid-cols-2 gap-4">
                                    <Field>
                                        <FieldLabel htmlFor="password">Password</FieldLabel>
                                        <Input
                                            id="password"
                                            type="password"
                                            onChange={(e) => setValues((prev) => ({ ...prev, password: e.target.value.trim() }))}
                                            required
                                        />
                                    </Field>
                                    <Field>
                                        <FieldLabel htmlFor="confirm-password">
                                            Confirm Password
                                        </FieldLabel>
                                        <Input
                                            id="confirm-password"
                                            type="password"
                                            onChange={(e) => setValues((prev) => ({ ...prev, confirmPassword: e.target.value.trim() }))}
                                            required />
                                    </Field>
                                </Field>
                                <FieldDescription>
                                    Must be at least 8 characters long.
                                </FieldDescription>
                            </Field>
                            <Field>
                                <Button type="submit">Create Account</Button>
                            </Field>
                            <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                                Or continue with
                            </FieldSeparator>
                            <Field className="grid grid-cols-1">
                                <Button variant="outline" className="cursor-pointer" type="button" onClick={() => signIn("google")}>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                        <path
                                            d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                    <span className="sr-only">Sign up with Google</span>
                                </Button>
                            </Field>
                            <FieldDescription className="text-center">
                                Already have an account? <Link href="/login">Log in</Link>
                            </FieldDescription>
                        </FieldGroup>
                    </form>
                    <div className="bg-muted relative hidden md:block">
                        <Image
                            src={signupImage}
                            alt="Image"
                            loading='lazy'
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                    </div>
                </CardContent>
            </Card>
            <FieldDescription className="px-6 text-center">
                By clicking continue, you agree to our <Link href="#">Terms of Service</Link>{" "}
                and <Link href="#">Privacy Policy</Link>.
            </FieldDescription>
        </div>
    )
}
