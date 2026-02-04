"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import { MapPin, Mail, Phone, GraduationCap, Calendar, Code, Zap, Target, Volume2, VolumeX } from "lucide-react"
import Image from "next/image"

export function AboutSection() {
    const [displayText, setDisplayText] = useState("")
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isVisible, setIsVisible] = useState(false)
    const [typingComplete, setTypingComplete] = useState(false)
    const [soundEnabled, setSoundEnabled] = useState(true)
    const [showScrollMessage, setShowScrollMessage] = useState(false)
    const sectionRef = useRef<HTMLElement>(null)
    const textRef = useRef<HTMLDivElement>(null)
    const audioContextRef = useRef<AudioContext | null>(null)

    const aboutText = "Dynamic Front-End Developer passionate about crafting immersive, responsive web experiences that captivate users and drive results. Expert in leveraging React.js, Next.js, Tailwind CSS, MUI, and ShadCN UI to build seamless, high-performance applications from the ground up—while seamlessly implementing RESTful APIs to connect front-end magic with robust back-end ecosystems. Master state management with Redux Toolkit and Zustand, and harness Firebase and Socket.io for real-time interactions that pulse with life, all tracked flawlessly through Git's full suite of functionalities, from branching and merging to collaborative workflows that keep code flowing smoothly. Eagerly diving deeper into the full-stack universe—honing mobile mastery with React Native, and exploring backend innovation through Python, FastAPI, and cutting-edge AI like LangChain and OpenAI for intelligent, conversational chatbots that redefine engagement. Let's collaborate to turn bold ideas into digital realities!"

    const stats = [
        { icon: Calendar, number: "2+", label: "Years Experience", color: "text-blue-400" },
        { icon: Code, number: "15+", label: "Projects Completed", color: "text-purple-400" },
        { icon: Zap, number: "10+", label: "Technologies", color: "text-cyan-400" },
        { icon: Target, number: "100%", label: "Client Satisfaction", color: "text-green-400" }
    ]

    const personalInfo = [
        { icon: MapPin, label: "Location", value: "Lahore, Pakistan", color: "text-red-400" },
        { icon: Mail, label: "Email", value: "jamshaidaliofficial992@gmail.com", color: "text-blue-400" },
        { icon: Phone, label: "Phone", value: "03058609606", color: "text-green-400" },
        { icon: GraduationCap, label: "Education", value: "BSCS - Lahore Leads University", color: "text-purple-400" }
    ]

    // Initialize audio context
    useEffect(() => {
        if (typeof window !== 'undefined') {
            audioContextRef.current = new AudioContext()
        }

        const resumeAudio = () => {
            if (audioContextRef.current?.state === "suspended") {
                audioContextRef.current.resume()
            }
        }
        window.addEventListener("click", resumeAudio, { once: true })
        window.addEventListener("keydown", resumeAudio, { once: true })
        return () => {
            window.removeEventListener("click", resumeAudio)
            window.removeEventListener("keydown", resumeAudio)
        }
    }, [])

    // Typing sound generator
    const playTypingSound = useCallback(() => {
        if (!soundEnabled || !audioContextRef.current) return
        const audioContext = audioContextRef.current

        const oscillator = audioContext.createOscillator()
        const gainNode = audioContext.createGain()

        oscillator.connect(gainNode)
        gainNode.connect(audioContext.destination)

        oscillator.frequency.setValueAtTime(1200 + Math.random() * 200, audioContext.currentTime)
        oscillator.type = "square"

        gainNode.gain.setValueAtTime(0.05, audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.05)

        oscillator.start()
        oscillator.stop(audioContext.currentTime + 0.05)
    }, [soundEnabled]) // Dependencies for playTypingSound

    // Completion sound
    const playCompletionSound = useCallback(() => {
        if (!soundEnabled || !audioContextRef.current) return

        const audioContext = audioContextRef.current
        const oscillator = audioContext.createOscillator()
        const gainNode = audioContext.createGain()

        oscillator.connect(gainNode)
        gainNode.connect(audioContext.destination)

        oscillator.frequency.setValueAtTime(600, audioContext.currentTime)
        oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.3)
        oscillator.type = 'sine'

        gainNode.gain.setValueAtTime(0.15, audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)

        oscillator.start(audioContext.currentTime)
        oscillator.stop(audioContext.currentTime + 0.3)
    }, [soundEnabled]) // Dependencies for playCompletionSound

    useEffect(() => {
        setShowScrollMessage(false)
    }, [isVisible, typingComplete])

    // Intersection Observer for animations
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true)
                    }
                })
            },
            { threshold: 0.3 }
        )

        if (sectionRef.current) {
            observer.observe(sectionRef.current)
        }

        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        if (isVisible && !typingComplete) {
            setDisplayText(aboutText)
            setTypingComplete(true)
        }
    }, [isVisible, typingComplete, aboutText])

    const toggleSound = () => {
        setSoundEnabled(!soundEnabled)
    }

    return (
        <section
            ref={sectionRef}
            id="about"
            className="py-24 relative overflow-hidden"
        >
            {/* Sound Toggle */}
            <button
                onClick={toggleSound}
                className="fixed top-6 right-6 z-50 p-3 rounded-full bg-black/20 backdrop-blur-md border border-white/10 hover:bg-black/30 transition-all duration-300 group"
            >
                {soundEnabled ? (
                    <Volume2 className="h-5 w-5 text-white/80 group-hover:text-white" />
                ) : (
                    <VolumeX className="h-5 w-5 text-white/80 group-hover:text-white" />
                )}
            </button>

            {/* Scroll Message */}
            {showScrollMessage && !typingComplete && (
                <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 bg-black/80 backdrop-blur-md rounded-lg p-6 text-center text-white z-50 border border-cyan-400/30 animate-bounce">
                    <div className="font-mono text-sm">
                        <span className="text-green-400 mr-2">$</span>
                        <span className="text-cyan-300">echo</span>
                        <span className="text-white"> &quot;Hold tight! The story is still unfolding...&quot;</span>
                    </div>
                </div>
            )}

            {/* Animated background elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-blue-900/20 to-purple-900/20"></div>
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className={`text-center mb-20 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    <div className="relative inline-block">
                        <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x bg-300%">
                            About Me
                        </h2>
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent opacity-30 blur-lg animate-gradient-x bg-300%">
                            About Me
                        </div>
                    </div>

                    {/* Animated underline */}
                    <div className="relative w-32 h-1 mx-auto">
                        <div className={`absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transform origin-center transition-all duration-1000 ${isVisible ? 'scale-x-100' : 'scale-x-0'}`}></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-sm opacity-50"></div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-[70%_30%] gap-10 items-start">
                    {/* Left Column - About Text and Stats */}
                    <div className={`space-y-8 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
                        {/* About Text Card */}
                        <div className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                            <div className="relative bg-black/40 backdrop-blur-xl rounded-2xl p-8 border border-white/10 group-hover:border-white/20 transition-all duration-500">
                                <div className="absolute top-4 left-4 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                                <div className="absolute top-4 left-10 w-3 h-3 bg-yellow-400 rounded-full animate-pulse animation-delay-300"></div>
                                <div className="absolute top-4 left-16 w-3 h-3 bg-red-400 rounded-full animate-pulse animation-delay-600"></div>

                                <div className="mt-8 font-mono">
                                    <span className="text-green-400 mr-2">$</span>
                                    <span className="text-cyan-300">cat</span>
                                    <span className="text-white"> about.txt</span>
                                </div>

                                <div ref={textRef} className="mt-4 h-60 overflow-y-auto">
                                    <p className="text-lg leading-relaxed text-white/90 font-mono">
                                        {displayText}
                                        {!typingComplete && <span className="animate-pulse text-green-400">█</span>}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className={`grid grid-cols-2 gap-6 transform transition-all duration-1000 ${typingComplete ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                            {stats.map((stat, index) => {
                                const Icon = stat.icon
                                return (
                                    <div
                                        key={index}
                                        className="group relative"
                                        style={{ animationDelay: `${index * 200}ms` }}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                                        <div className="relative bg-black/30 backdrop-blur-xl rounded-xl p-6 border border-white/10 group-hover:border-white/20 transition-all duration-500 text-center group-hover:scale-105">
                                            <Icon className={`h-8 w-8 mx-auto mb-3 ${stat.color} group-hover:scale-110 transition-transform duration-300`} />
                                            <h3 className="text-3xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                                                {stat.number}
                                            </h3>
                                            <p className="text-sm text-white/70 font-medium">{stat.label}</p>

                                            {/* Hover glow */}
                                            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-400/0 to-purple-400/0 group-hover:from-blue-400/10 group-hover:to-purple-400/10 transition-all duration-500"></div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Right Column - Personal Info */}
                    <div className={`transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
                        <div className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                            <div className="relative bg-black/40 backdrop-blur-xl rounded-2xl p-8 border border-white/10 group-hover:border-white/20 transition-all duration-500">
                                <div className="flex items-center mb-8">
                                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mr-4">
                                        <Code className="h-6 w-6 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white">Personal Info</h3>
                                </div>

                                <div className="space-y-6">
                                    {personalInfo.map((info, index) => {
                                        const Icon = info.icon
                                        return (
                                            <div
                                                key={index}
                                                className={`group flex items-start space-x-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all duration-300 transform ${typingComplete ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                                                style={{
                                                    transitionDelay: typingComplete ? `${index * 150}ms` : '0ms'
                                                }}
                                            >
                                                <div className={`p-2 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 group-hover:scale-110 transition-transform duration-300`}>
                                                    <Icon className={`h-5 w-5 ${info.color}`} />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-white/70 mb-1">{info.label}</p>
                                                    <p className="text-white font-medium break-all">{info.value}</p>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>

                                {/* Profile image placeholder */}
                                <div
                                    className={`mt-8 text-center transform transition-all duration-700 ${typingComplete ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                                        }`}
                                    style={{ transitionDelay: "800ms" }}
                                >
                                    <div className="relative inline-block">
                                        <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-purple-500 p-1">
                                            <div className="w-full h-full rounded-full bg-black/80 flex items-center justify-center overflow-hidden">
                                                <Image
                                                    src="/images/MyProfile.png"
                                                    alt="Jamshaid Ali"
                                                    width={120} // Adjusted to fit within the container after padding
                                                    height={120} // Adjusted to fit within the container after padding
                                                    className="rounded-full object-contain" // Changed to object-contain
                                                />
                                            </div>
                                        </div>
                                        {/* Floating particles */}
                                        <div className="absolute -top-2 -right-2 w-4 h-4 bg-blue-400 rounded-full animate-ping opacity-60"></div>
                                        <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-purple-400 rounded-full animate-ping opacity-60 animation-delay-500"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Custom styles */}
            <style jsx>{`
                @keyframes gradient-x {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                .animate-gradient-x {
                    animation: gradient-x 3s ease infinite;
                }
                .bg-300\% {
                    background-size: 300%;
                }
                .animation-delay-300 {
                    animation-delay: 300ms;
                }
                .animation-delay-500 {
                    animation-delay: 500ms;
                }
                .animation-delay-600 {
                    animation-delay: 600ms;
                }
                .animation-delay-2000 {
                    animation-delay: 2000ms;
                }
            `}</style>
        </section>
    )
}
