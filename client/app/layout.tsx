import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google"
import "../public/css/globals.css"
import 'notyf/notyf.min.css'
import { Toaster } from "@/components/ui/sonner"
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import AuthProvider from "@/components/AuthProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: 'DishDesk',
  description: 'A place to share your favorite dishes',
  icons: {
    icon: '/images/chef.svg'
  }
}

export default function RootLayout(
  { children }: Readonly<{ children: React.ReactNode; }>
) {
  return (
    <>
      <html lang="en" suppressHydrationWarning>
        <body className={`${geistSans.variable} ${geistMono.variable} antialiased`} >
          <AuthProvider>
            <Toaster />
            <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              enableSystem={false}
              disableTransitionOnChange
            >
              {children}
            </ThemeProvider>
          </AuthProvider>
        </body>
      </html>
    </>
  )
}