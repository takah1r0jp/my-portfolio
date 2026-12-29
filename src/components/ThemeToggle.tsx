"use client"

import { Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"

type Theme = "light" | "dark"

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark")

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("theme")
    const initialTheme: Theme = savedTheme === "light" ? "light" : "dark"
    setTheme(initialTheme)
    document.documentElement.dataset.theme = initialTheme
  }, [])

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "light" ? "dark" : "light"
    setTheme(nextTheme)
    document.documentElement.dataset.theme = nextTheme
    window.localStorage.setItem("theme", nextTheme)
  }

  const isDark = theme === "dark"

  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={isDark ? "ライトモードに切り替える" : "ダークモードに切り替える"} title={isDark ? "ライトモードに切り替える" : "ダークモードに切り替える"}>
      {isDark ? <Sun aria-hidden="true" size={17} /> : <Moon aria-hidden="true" size={17} />}
    </button>
  )
}
