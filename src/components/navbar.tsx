"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Home, User, Code, Wrench, Mail } from "lucide-react"

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [activeSection, setActiveSection] = useState("home")

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)

            // Update active section based on scroll position
            const sections = ["home", "about", "projects", "skills", "contact"]
            const scrollPosition = window.scrollY + 100

            for (const section of sections) {
                const element = document.querySelector(`#${section}`)
                if (element) {
                    const { offsetTop, offsetHeight } = element as HTMLElement
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(section)
                        break
                    }
                }
            }
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const navItems = [
        { name: "Home", href: "#home", icon: Home },
        { name: "About", href: "#about", icon: User },
        { name: "Projects", href: "#projects", icon: Code },
        { name: "Skills", href: "#skills", icon: Wrench },
        { name: "Contact", href: "#contact", icon: Mail },
    ]

    const handleNavClick = (href: string) => {
        setIsOpen(false)
        const element = document.querySelector(href)
        if (element) {
            element.scrollIntoView({ behavior: "smooth" })
        }
    }

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? "bg-black/20 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-blue-500/5"
                    : "bg-transparent"
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        {/* Enhanced Logo */}
                        <div className="flex-shrink-0 group">
                            <div className="relative">
                                <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x bg-300% cursor-pointer transition-all duration-300 group-hover:scale-105">
                                    Jamshaid Ali
                                </h1>
                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent opacity-0 group-hover:opacity-30 blur-lg transition-opacity duration-300 animate-gradient-x bg-300%">
                                    Jamshaid Ali
                                </div>
                                {/* Animated underline */}
                                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400 group-hover:w-full transition-all duration-500"></div>
                            </div>
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden md:block">
                            <div className="flex items-center space-x-2 bg-white/5 backdrop-blur-md rounded-full px-6 py-2 border border-white/10">
                                {navItems.map((item, index) => {
                                    const isActive = activeSection === item.href.replace('#', '')
                                    const Icon = item.icon

                                    return (
                                        <button
                                            key={item.name}
                                            onClick={() => handleNavClick(item.href)}
                                            className={`relative group flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive
                                                ? "text-white bg-gradient-to-r from-blue-500/30 to-purple-500/30 shadow-lg shadow-blue-500/20"
                                                : "text-white/70 hover:text-white hover:bg-white/10"
                                                }`}
                                            style={{
                                                animationDelay: `${index * 100}ms`,
                                            }}
                                        >
                                            <Icon className={`h-4 w-4 transition-all duration-300 ${isActive ? "text-blue-300" : "text-white/60 group-hover:text-white/80"
                                                }`} />
                                            <span className="hidden lg:block">{item.name}</span>

                                            {/* Active indicator */}
                                            {isActive && (
                                                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 animate-pulse"></div>
                                            )}

                                            {/* Hover glow */}
                                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400/0 to-purple-400/0 group-hover:from-blue-400/10 group-hover:to-purple-400/10 transition-all duration-300"></div>
                                        </button>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Enhanced Mobile menu button */}
                        <div className="md:hidden">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setIsOpen(!isOpen)}
                                className="relative group p-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-all duration-300"
                            >
                                <div className="relative">
                                    {isOpen ? (
                                        <X className="h-6 w-6 text-white transition-all duration-300 rotate-90" />
                                    ) : (
                                        <Menu className="h-6 w-6 text-white transition-all duration-300" />
                                    )}
                                </div>
                                {/* Button glow effect */}
                                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/20 group-hover:to-purple-500/20 transition-all duration-300"></div>
                            </Button>
                        </div>
                    </div>

                    {/* Enhanced Mobile Navigation */}
                    <div
                        className={`md:hidden transition-all duration-500 ease-out ${isOpen
                            ? "max-h-96 opacity-100 translate-y-0"
                            : "max-h-0 opacity-0 -translate-y-4 overflow-hidden"
                            }`}
                    >
                        <div className="px-4 pt-4 pb-6 space-y-3 bg-black/40 backdrop-blur-xl rounded-2xl mt-4 border border-white/10 shadow-2xl shadow-blue-500/10">
                            {navItems.map((item, index) => {
                                const isActive = activeSection === item.href.replace('#', '')
                                const Icon = item.icon

                                return (
                                    <button
                                        key={item.name}
                                        onClick={() => handleNavClick(item.href)}
                                        className={`relative group flex items-center space-x-4 w-full px-4 py-3 rounded-xl text-left transition-all duration-300 ${isActive
                                            ? "text-white bg-gradient-to-r from-blue-500/30 to-purple-500/30 shadow-lg shadow-blue-500/20"
                                            : "text-white/70 hover:text-white hover:bg-white/10 hover:translate-x-2"
                                            }`}
                                        style={{
                                            animationDelay: `${index * 100}ms`,
                                            transform: isOpen ? "translateY(0)" : "translateY(-20px)",
                                            transition: `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${index * 100}ms`,
                                        }}
                                    >
                                        <Icon className={`h-5 w-5 transition-all duration-300 ${isActive ? "text-blue-300" : "text-white/60 group-hover:text-white/80"
                                            }`} />
                                        <span className="font-medium">{item.name}</span>

                                        {/* Active indicator */}
                                        {isActive && (
                                            <>
                                                <div className="absolute right-4 top-1/2 -translate-y-1/2 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                                                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10"></div>
                                            </>
                                        )}

                                        {/* Hover effect */}
                                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-400/0 to-purple-400/0 group-hover:from-blue-400/5 group-hover:to-purple-400/5 transition-all duration-300"></div>
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Floating Navigation Dots (Optional Enhancement) */}
            <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col space-y-4">
                {navItems.map((item) => {
                    const isActive = activeSection === item.href.replace('#', '')
                    return (
                        <button
                            key={item.name}
                            onClick={() => handleNavClick(item.href)}
                            className="group relative"
                            title={item.name}
                        >
                            <div className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${isActive
                                ? "bg-blue-400 border-blue-400 scale-125"
                                : "bg-transparent border-white/40 hover:border-white/70 hover:bg-white/20"
                                }`}>
                                {isActive && (
                                    <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-30"></div>
                                )}
                            </div>

                            {/* Tooltip */}
                            <div className="absolute right-8 top-1/2 -translate-y-1/2 px-3 py-1 bg-black/80 backdrop-blur-md rounded-lg text-white text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap border border-white/10">
                                {item.name}
                            </div>
                        </button>
                    )
                })}
            </div>

            {/* Custom CSS */}
            <style jsx>{`
                @keyframes gradient-x {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                .animate-gradient-x {
                    animation: gradient-x 3s ease infinite;
                }
                .bg-300\\% {
                    background-size: 300%;
                }
            `}</style>
        </>
    )
}