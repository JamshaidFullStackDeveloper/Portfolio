"use client"

import { useEffect, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown, Download, Github, Linkedin, Mail, Volume2, VolumeX } from "lucide-react"
// Extend Window interface for webkitAudioContext
interface Window {
    webkitAudioContext?: typeof AudioContext;
}
export function HeroSection() {
    const [displayText, setDisplayText] = useState("")
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isTyping, setIsTyping] = useState(false)
    const [soundEnabled, setSoundEnabled] = useState(true)
    const [showContent, setShowContent] = useState(false)
    const [showResumeOptions, setShowResumeOptions] = useState(false)
    const [showPdfModal, setShowPdfModal] = useState(false)
    const audioContextRef = useRef<AudioContext | null>(null)
    const videoRef = useRef<HTMLVideoElement>(null)
    const fullText = "Full Stack Developer & Software Engineer"

    // Initialize audio context
    useEffect(() => {
        if (typeof window !== 'undefined') {
            audioContextRef.current = new (window.AudioContext || (window as Window).webkitAudioContext)()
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

    // Ensure video plays continuously
    useEffect(() => {
        const video = videoRef.current
        if (video) {
            const handleVideoEnd = () => {
                video.currentTime = 0
                video.play().catch(console.error)
            }

            const handleCanPlay = () => {
                video.play().catch(console.error)
            }

            video.addEventListener('ended', handleVideoEnd)
            video.addEventListener('canplay', handleCanPlay)

            video.play().catch(console.error)

            return () => {
                video.removeEventListener('ended', handleVideoEnd)
                video.removeEventListener('canplay', handleCanPlay)
            }
        }
    }, [])

    // Typing sound generator
    const playTypingSound = () => {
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
    }

    // Completion sound
    const playCompletionSound = () => {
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
    }

    // Typing animation with sound
    useEffect(() => {
        const startDelay = setTimeout(() => {
            setIsTyping(true)
        }, 1500)

        return () => clearTimeout(startDelay)
    }, [])

    useEffect(() => {
        if (isTyping && currentIndex < fullText.length) {
            const timeout = setTimeout(() => {
                setDisplayText((prev) => prev + fullText[currentIndex])
                setCurrentIndex((prev) => prev + 1)
                playTypingSound()
            }, 80 + Math.random() * 40)
            return () => clearTimeout(timeout)
        } else if (isTyping && currentIndex >= fullText.length) {
            playCompletionSound()
            setTimeout(() => setShowContent(true), 500)
        }
    }, [currentIndex, fullText, isTyping])

    const scrollToAbout = () => {
        const aboutSection = document.querySelector("#about")
        if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: "smooth" })
        }
    }

    const toggleSound = () => {
        setSoundEnabled(!soundEnabled)
    }

    const handleResumeClick = () => {
        setShowResumeOptions(!showResumeOptions)
    }

    const handleViewResume = () => {
        setShowResumeOptions(false)
        setShowPdfModal(true)
    }

    const handleDownloadResume = () => {
        setShowResumeOptions(false)
        const link = document.createElement('a')
        link.href = '/images/Jamshaid-Ali-Resume.pdf'
        link.download = 'Jamshaid_Ali_Resume.pdf'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }

    const handleGetInTouch = () => {
        window.open('https://mail.google.com/mail/?view=cm&to=jamshaidaliofficial992@gmail.com', '_blank')
    }

    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24 px-4">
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

            <div className="max-w-7xl w-full mx-auto text-center relative z-10">
                {/* Main Content Container */}
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Side - Text Content */}
                    <div className="space-y-8 text-left lg:text-left">
                        {/* Name with Spectacular Animation */}
                        <div className="space-y-6">
                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold relative">
                                <span className="bg-gradient-to-r from-blue-400 via-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x bg-300% leading-tight">
                                    Jamshaid Ali
                                </span>
                                <span className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent opacity-50 blur-lg animate-gradient-x bg-300% leading-tight">
                                    Jamshaid Ali
                                </span>
                            </h1>

                            {/* Typing Text with Terminal Style */}
                            <div className="h-12 md:h-16 flex items-center lg:justify-start justify-center">
                                <div className="bg-black/30 backdrop-blur-md rounded-lg px-6 py-3 border border-green-500/30 font-mono">
                                    <span className="text-green-400 mr-2">$</span>
                                    <span className="text-lg md:text-xl text-white">
                                        {displayText}
                                    </span>
                                    <span className="animate-pulse text-green-400 ml-1">
                                        {isTyping ? "█" : ""}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Content that appears after typing */}
                        <div className={`transition-all duration-1000 space-y-8 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            {/* Description with Glassmorphism */}
                            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-2xl">
                                <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                                    Extensive experience crafting
                                    <span className="text-blue-300 font-semibold"> responsive web applications</span> using
                                    <span className="text-purple-300 font-semibold">React.js, Next.js</span>, and cutting-edge technologies.
                                    <br />
                                    Dedicated to delivering <span className="text-pink-300 font-semibold">outstanding user experiences</span> and
                                    <span className="text-cyan-300 font-semibold"> robust, scalable solutions</span>.
                                </p>
                            </div>

                            {/* Enhanced CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 lg:justify-start justify-center relative">
                                <div className="relative">
                                    <Button
                                        size="lg"
                                        onClick={handleResumeClick}
                                        className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0 px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-2xl"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        <Download className="mr-3 h-6 w-6 group-hover:animate-bounce" />
                                        Download Resume
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                                    </Button>
                                    {showResumeOptions && (
                                        <div className="absolute mt-2 w-48 bg-white/10 backdrop-blur-md rounded-lg shadow-xl border border-white/20 z-50">
                                            <button
                                                onClick={handleViewResume}
                                                className="w-full text-left px-4 py-2 text-white hover:bg-white/20 transition-all duration-200"
                                            >
                                                View Resume
                                            </button>
                                            <button
                                                onClick={handleDownloadResume}
                                                className="w-full text-left px-4 py-2 text-white hover:bg-white/20 transition-all duration-200"
                                            >
                                                Download Resume
                                            </button>
                                        </div>
                                    )}
                                </div>
                                <Button
                                    variant="outline"
                                    size="lg"
                                    onClick={handleGetInTouch}
                                    className="group relative overflow-hidden bg-transparent border-2 border-cyan-400/50 hover:border-cyan-400 text-cyan-300 hover:text-cyan-500 px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105 backdrop-blur-sm"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/0 to-cyan-600/0 group-hover:from-cyan-600/20 group-hover:to-purple-600/20 transition-all duration-300"></div>
                                    <Mail className="mr-3 h-6 w-6 group-hover:animate-pulse" />
                                    Get In Touch
                                </Button>
                            </div>

                            {/* Enhanced Social Links */}
                            <div className="flex lg:justify-start justify-center space-x-6">
                                {[
                                    { href: "https://linkedin.com/in/jamshaid-ali-180b65190", icon: Linkedin, color: "text-blue-400 hover:text-blue-300", bg: "hover:bg-blue-500/20" },
                                    { href: "https://github.com/jamshaidali", icon: Github, color: "text-white hover:text-gray-300", bg: "hover:bg-white/10" },
                                    { href: "https://mail.google.com/mail/?view=cm&to=jamshaidaliofficial992@gmail.com", icon: Mail, color: "text-green-400 hover:text-green-300", bg: "hover:bg-green-500/20" }
                                ].map((social, index) => (
                                    <a
                                        key={index}
                                        href={social.href}
                                        target={social.href.startsWith('http') ? "_blank" : undefined}
                                        rel={social.href.startsWith('http') ? "noopener noreferrer" : undefined}
                                        className={`p-4 rounded-full bg-white/5 backdrop-blur-md border border-white/10 ${social.bg} ${social.color} transition-all duration-300 hover:scale-110 hover:rotate-12 shadow-lg hover:shadow-2xl group relative`}
                                    >
                                        <social.icon className="h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Profile Video */}
                    <div className="flex justify-center lg:justify-end">
                        <div className="relative w-80 md:w-96 aspect-video animate-float">
                            {/* Outer spinning gradient glow */}
                            <div className="absolute inset-0 rounded-md bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 animate-spin-slow blur-xl"></div>

                            {/* Main video wrapper with gradient border */}
                            <div className="relative w-full h-full rounded-md bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 shadow-2xl p-0">
                                <div className="relative w-full h-full rounded-md overflow-hidden">

                                    {/* Video Element */}
                                    <video
                                        ref={videoRef}
                                        src="/images/Laptop screen video.mp4"
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        preload="auto"
                                        className="absolute inset-0 w-full h-full object-cover object-top transform-gpu scale-115"
                                        onError={(e) => {
                                            console.error('Video failed to load:', e)
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Floating particles */}
                            <div className="absolute -top-2 -right-2 w-4 h-4 bg-blue-400 rounded-full animate-ping opacity-75"></div>
                            <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-purple-400 rounded-full animate-ping opacity-75 animation-delay-300"></div>
                            <div className="absolute top-1/2 -right-4 w-2 h-2 bg-cyan-400 rounded-full animate-ping opacity-75 animation-delay-500"></div>
                        </div>
                    </div>
                </div>

                {/* Enhanced Scroll Indicator */}
                <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                    <button
                        onClick={scrollToAbout}
                        className="group relative p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 animate-bounce hover:animate-none"
                    >
                        <ArrowDown className="h-7 w-7 text-white/80 group-hover:text-white group-hover:translate-y-1 transition-all duration-300" />
                        <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300"></div>
                    </button>
                </div>
            </div>

            {/* PDF Modal */}
            {showPdfModal && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="relative w-full max-w-4xl h-[80vh] bg-white rounded-lg overflow-hidden">
                        <button
                            onClick={() => setShowPdfModal(false)}
                            className="absolute top-4 right-4 z-50 p-2 bg-black/50 rounded-full text-white hover:bg-black/70"
                        >
                            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <iframe
                            src="/images/Jamshaid-Ali-Resume.pdf"
                            className="w-full h-full"
                            title="Resume Preview"
                        />
                    </div>
                </div>
            )}

            {/* Custom CSS animations */}
            <style jsx>{`
                @keyframes gradient-x {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                }
                .animate-gradient-x {
                    animation: gradient-x 3s ease infinite;
                }
                .animate-spin-slow {
                    animation: spin-slow 8s linear infinite;
                }
                .animate-float {
                    animation: float 6s ease-in-out infinite;
                }
                .bg-300\\% {
                    background-size: 300%;
                }
                .animation-delay-300 {
                    animation-delay: 300ms;
                }
                .animation-delay-500 {
                    animation-delay: 500ms;
                }
            `}</style>
        </section>
    )
}
