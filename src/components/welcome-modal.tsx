"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Sparkles, Code, Zap, Palette, TrendingUp, Star } from "lucide-react"
import { TextGenerateEffect } from "@/lib/TextWithSound"
// import { TextGenerateEffect } from "./ui/text-generate-effect"

export function WelcomeModal() {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true)
        }, 1000)

        return () => clearTimeout(timer)
    }, [])

    const handleClose = () => {
        setIsVisible(false)
    }

    if (!isVisible) return null

    return (
        <div className="fixed inset-0 bg-gradient-to-br from-black/60 via-blue-900/30 to-purple-900/30 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-hidden">
            {/* Floating particles */}
            <div className="absolute inset-0">
                <div className="absolute top-20 left-20 w-2 h-2 bg-blue-400 rounded-full animate-ping opacity-75"></div>
                <div className="absolute top-1/2 right-32 w-3 h-3 bg-purple-400 rounded-full animate-ping opacity-75 animation-delay-1000"></div>
                <div className="absolute bottom-20 left-1/4 w-1 h-1 bg-cyan-400 rounded-full animate-ping opacity-75 animation-delay-2000"></div>
                <div className="absolute bottom-1/2 right-1/4 w-2 h-2 bg-pink-400 rounded-full animate-ping opacity-75 animation-delay-3000"></div>
            </div>

            <Card className="max-w-lg w-full bg-black/80 backdrop-blur-xl border-white/10 border border-opacity-20 relative overflow-hidden shadow-2xl shadow-blue-500/20 animate-scale-in">
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-cyan-500/5"></div>

                <CardHeader className="text-center relative z-10">
                    <Button variant="ghost" size="sm" onClick={handleClose} className="absolute right-2 top-2 h-8 w-8 p-0 hover:bg-white/10 transition-colors">
                        <X className="h-4 w-4" />
                    </Button>

                    {/* Animated icon with sparkles */}
                    <div className="relative mx-auto w-20 h-20 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30 animate-float">
                        <Code className="h-10 w-10 text-white relative z-10" />
                        <Sparkles className="absolute -top-2 -right-2 h-6 w-6 text-yellow-300 animate-pulse" />
                        <Zap className="absolute -bottom-2 -left-2 h-6 w-6 text-yellow-300 animate-pulse animation-delay-500" />
                    </div>

                    <CardTitle className="text-3xl bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2 animate-gradient-x bg-300%">
                        Welcome Aboard! 🚀
                    </CardTitle>
                    <p className="text-md font-bold text-white/70">Jamshaid Ali&apos;s Digital Universe</p>
                </CardHeader>

                <CardContent className="relative z-10 space-y-6">
                    <div className="space-y-3">
                        <div className="text-lg leading-relaxed text-white/90 text-center">
                            <TextGenerateEffect
                                words={`Hey there! I'm Jamshaid Ali, a passionate Frontend Developer crafting immersive web experiences with React, Next.js, and cutting-edge tech. Thrilled you've found your way here!`}
                            />
                        </div>
                        <p className="text-sm text-white/70 text-center italic">
                            Dive into my projects, skills, and let&apos;s spark something extraordinary together! ✨
                        </p>
                    </div>

                    {/* Quick stats row */}
                    <div className="flex justify-around items-center text-xs bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                        <div className="flex items-center space-x-1 text-blue-300">
                            <Palette className="h-3 w-3" />
                            <span>15+ Projects</span>
                        </div>
                        <div className="flex items-center space-x-1 text-purple-300">
                            <Star className="h-3 w-3" />
                            <span>2+ Years Exp</span>
                        </div>
                        <div className="flex items-center space-x-1 text-cyan-300">
                            <TrendingUp className="h-3 w-3" />
                            <span>100% Satisfaction</span>
                        </div>
                    </div>

                    <Button
                        onClick={handleClose}
                        className="w-full group relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 hover:from-blue-700 hover:via-purple-700 hover:to-cyan-700 border-0 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/40"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                        <Sparkles className="mr-2 h-4 w-4 group-hover:animate-spin transition-transform duration-300 relative z-10" />
                        <span className="relative z-10">Start Exploring</span>
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}

// Custom styles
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
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
    }
    .animate-float {
        animation: float 3s ease-in-out infinite;
    }
    @keyframes scale-in {
        from {
            opacity: 0;
            transform: scale(0.9);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
    .animate-scale-in {
        animation: scale-in 0.3s ease-out;
    }
    .animation-delay-500 {
        animation-delay: 0.5s;
    }
    .animation-delay-1000 {
        animation-delay: 1s;
    }
    .animation-delay-2000 {
        animation-delay: 2s;
    }
    .animation-delay-3000 {
        animation-delay: 3s;
    }
`}</style>