import localFont from "next/font/local"
import { GeistMono } from "geist/font/mono"
import { GeistSans } from "geist/font/sans"

import { cn } from "@/lib/utils"

const handwritten = localFont({
  src: "../assets/fonts/Caveat-Variable.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  preload: false,
  variable: "--font-handwritten",
})
export const fontVariables = cn(
  GeistSans.variable,
  GeistMono.variable,
  handwritten.variable,
  "[--font-sans:var(--font-geist-sans)]",
  "[--font-mono:var(--font-geist-mono)]"
)
