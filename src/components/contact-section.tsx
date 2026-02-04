"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
    Mail,
    Phone,
    MapPin,
    MessageSquare,
    Clock,
    Star,
    Globe,
    Linkedin,
    Github,
    Twitter,
    ArrowRight,
    Sparkles,
    Calendar,
    User,
    TrendingUp,
    Copy,
    CheckCircle,
    ExternalLink
} from "lucide-react"

export function ContactSection() {
    const [visibleCards, setVisibleCards] = useState<number[]>([])
    const [hoveredCard, setHoveredCard] = useState<number | null>(null)
    const [copiedText, setCopiedText] = useState<string | null>(null)
    const [showPhoneNumber, setShowPhoneNumber] = useState(false)
    const sectionRef = useRef<HTMLElement>(null)

    const phoneNumber = "+923058609606"

    // Intersection Observer for scroll animations
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = parseInt(entry.target.getAttribute('data-index') || '0')
                        setVisibleCards(prev => [...new Set([...prev, index])])
                    }
                })
            },
            { threshold: 0.2 }
        )

        const contactCards = document.querySelectorAll('.contact-card')
        contactCards.forEach(card => observer.observe(card))

        return () => observer.disconnect()
    }, [])

    const copyToClipboard = async (text: string, type: string) => {
        try {
            await navigator.clipboard.writeText(text)
            setCopiedText(type)
            setTimeout(() => setCopiedText(null), 2000)
        } catch (err) {
            console.error('Failed to copy:', err)
        }
    }

    const handleEmailClick = () => {
        window.open('https://mail.google.com/mail/?view=cm&to=jamshaidaliofficial992@gmail.com', '_blank')
    }

    const handlePhoneClick = () => {
        setShowPhoneNumber(true)
        setTimeout(() => setShowPhoneNumber(false), 5000)
    }

    const contactMethods = [
        {
            icon: Mail,
            title: "Email",
            value: "jamshaidaliofficial992@gmail.com",
            description: "Send me an email anytime",
            color: "from-blue-500 to-cyan-500",
            bgColor: "bg-blue-500/10",
            borderColor: "border-blue-500/20",
            textColor: "text-blue-400",
            available: "24/7",
            response: "2-4 hours",
            count: "Email"
        },
        {
            icon: Phone,
            title: "Phone",
            value: phoneNumber,
            description: "Call me for urgent matters",
            color: "from-green-500 to-emerald-500",
            bgColor: "bg-green-500/10",
            borderColor: "border-green-500/20",
            textColor: "text-green-400",
            available: "9 AM - 8 PM",
            response: "Immediate",
            count: "Call"
        },
        {
            icon: MapPin,
            title: "Location",
            value: "Lahore, Pakistan",
            description: "Available for local meetings",
            color: "from-purple-500 to-pink-500",
            bgColor: "bg-purple-500/10",
            borderColor: "border-purple-500/20",
            textColor: "text-purple-400",
            available: "PKT Zone",
            response: "In-person",
            count: "Meet"
        }
    ]

    const socialLinks = [
        {
            icon: Linkedin,
            label: "LinkedIn",
            color: "from-blue-600 to-blue-500",
            bgColor: "bg-blue-500/10",
            borderColor: "border-blue-500/20",
            textColor: "text-blue-400",
            followers: "500+"
        },
        {
            icon: Github,
            label: "GitHub",
            color: "from-gray-600 to-gray-500",
            bgColor: "bg-gray-500/10",
            borderColor: "border-gray-500/20",
            textColor: "text-gray-400",
            followers: "120+"
        },
        {
            icon: Twitter,
            label: "Twitter",
            color: "from-cyan-600 to-cyan-500",
            bgColor: "bg-cyan-500/10",
            borderColor: "border-cyan-500/20",
            textColor: "text-cyan-400",
            followers: "300+"
        },
        {
            icon: Globe,
            label: "Portfolio",
            color: "from-purple-600 to-purple-500",
            bgColor: "bg-purple-500/10",
            borderColor: "border-purple-500/20",
            textColor: "text-purple-400",
            followers: "Visit"
        }
    ]

    const quickStats = [
        { label: "Response Time", value: "< 2 Hours", icon: Clock },
        { label: "Projects Done", value: "50+", icon: TrendingUp },
        { label: "Happy Clients", value: "25+", icon: User },
        { label: "Availability", value: "Open", icon: Calendar }
    ]

    return (
        <section ref={sectionRef} id="contact" className="py-24 relative overflow-hidden">
            {/* Phone Number Popup */}
            {showPhoneNumber && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-black/90 backdrop-blur-md rounded-2xl p-8 text-center text-white max-w-md w-full border border-green-400/30 animate-in fade-in zoom-in duration-200">
                        <Phone className="h-16 w-16 text-green-400 mx-auto mb-6 animate-bounce" />
                        <h3 className="text-2xl font-bold mb-4">Call Me Now!</h3>
                        <p className="text-lg font-mono bg-green-500/20 rounded-lg p-4 mb-6 border border-green-500/30">
                            {phoneNumber}
                        </p>
                        <button
                            onClick={() => setShowPhoneNumber(false)}
                            className="px-6 py-3 bg-green-500/80 hover:bg-green-500 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            {/* Animated background elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-indigo-900/20 to-purple-900/20"></div>
            <div className="absolute top-40 left-16 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-40 right-16 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Enhanced Header */}
                <div className="text-center mb-20">
                    <div className="relative inline-block mb-8">
                        <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x bg-300%">
                            Get In Touch
                        </h2>
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent opacity-30 blur-lg animate-gradient-x bg-300%">
                            Get In Touch
                        </div>
                    </div>

                    {/* Animated underline */}
                    <div className="relative w-32 h-1 mx-auto mb-6">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-sm opacity-50"></div>
                    </div>

                    <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-8">
                        Ready to bring your <span className="text-blue-300 font-semibold">next project</span> to life?
                        Let&apos;s discuss how we can work together to create something amazing.
                    </p>
                    {/* Quick Stats */}
                    <div className="flex justify-center space-x-8 text-center mb-8">
                        {quickStats.map((stat, index) => {
                            const StatIcon = stat.icon
                            return (
                                <div key={index} className="group">
                                    <div className="flex items-center justify-center mb-2">
                                        <StatIcon className="h-5 w-5 text-blue-400 mr-2" />
                                        <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                                            {stat.value}
                                        </div>
                                    </div>
                                    <div className="text-white/60 text-sm">{stat.label}</div>
                                </div>
                            )
                        })}
                    </div>

                    {/* Availability Badge */}
                    <div className="flex justify-center">
                        <Badge className="bg-green-500/20 border-green-500/30 text-green-300 px-4 py-2 text-sm font-medium">
                            <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                            Available for new projects
                        </Badge>
                    </div>
                </div>

                {/* Contact Methods Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {contactMethods.map((method, index) => {
                        const Icon = method.icon
                        const isVisible = visibleCards.includes(index)
                        const isHovered = hoveredCard === index
                        const isCopied = copiedText === method.title

                        return (
                            <div
                                key={index}
                                data-index={index}
                                className={`contact-card group transform transition-all duration-700 cursor-pointer ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
                                    }`}
                                style={{ transitionDelay: `${index * 200}ms` }}
                                onMouseEnter={() => setHoveredCard(index)}
                                onMouseLeave={() => setHoveredCard(null)}
                                onClick={() => {
                                    if (method.title === "Email") {
                                        handleEmailClick()
                                    } else if (method.title === "Phone") {
                                        handlePhoneClick()
                                    } else {
                                        copyToClipboard(method.value, method.title)
                                    }
                                }}
                            >
                                <Card className={`h-full bg-black/40 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500 group-hover:scale-105 relative overflow-hidden ${isHovered ? 'ring-2 ring-blue-400/50' : ''
                                    }`}>
                                    {/* Card header with icon */}
                                    <CardHeader className="pb-4 relative">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className={`p-3 rounded-xl bg-gradient-to-r ${method.color} bg-opacity-20 group-hover:scale-110 transition-transform duration-300`}>
                                                <Icon className={`h-6 w-6 ${method.textColor}`} />
                                            </div>
                                            <div className="flex items-center space-x-1">
                                                <Badge className={`${method.bgColor} ${method.borderColor} ${method.textColor} border text-xs`}>
                                                    {method.available}
                                                </Badge>
                                            </div>
                                        </div>

                                        <CardTitle className={`text-lg text-white group-hover:${method.textColor} transition-colors duration-300 flex items-center justify-between`}>
                                            {method.title}
                                            {method.title === "Phone" && showPhoneNumber ? (
                                                <CheckCircle className="h-4 w-4 text-green-400" />
                                            ) : (
                                                <Copy className={`h-4 w-4 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
                                            )}
                                        </CardTitle>
                                    </CardHeader>

                                    <CardContent className="space-y-4">
                                        <div>
                                            <p className="text-white font-medium text-lg mb-1">{method.value}</p>
                                            <p className="text-white/60 text-sm">{method.description}</p>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-2">
                                                <Star className="h-4 w-4 text-yellow-400" />
                                                <span className="text-xs text-white/60">Response: {method.response}</span>
                                            </div>
                                            <ArrowRight className={`h-4 w-4 ${method.textColor} transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
                                        </div>
                                    </CardContent>

                                    {/* Card glow effect */}
                                    <div className={`absolute inset-0 rounded-lg bg-gradient-to-r ${method.color} opacity-0 group-hover:opacity-10 transition-all duration-500 pointer-events-none`}></div>

                                    {/* Copy feedback */}
                                    {isCopied && method.title !== "Phone" && (
                                        <div className="absolute top-2 right-2 bg-green-500/20 backdrop-blur-sm rounded-full p-2 border border-green-500/30">
                                            <CheckCircle className="h-4 w-4 text-green-400" />
                                        </div>
                                    )}
                                </Card>
                            </div>
                        )
                    })}
                </div>

                {/* Social Links Section */}
                {/* <div className="mb-16"> */}
                {/* <div className="text-center mb-12"> */}
                {/* <h3 className="text-2xl font-bold text-white mb-4 flex items-center justify-center"> */}
                {/* <Sparkles className="h-6 w-6 mr-3 text-purple-400" /> */}
                {/* Connect on Social */}
                {/* </h3> */}
                {/* <p className="text-white/60">Follow me on social media for updates and insights</p> */}
                {/* </div> */}
                {/*  */}
                {/* <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"> */}
                {/* {socialLinks.map((social, index) => { */}
                {/* const SocialIcon = social.icon */}
                {/* const isVisible = visibleCards.includes(index + 3) */}
                {/*  */}
                {/* return ( */}
                {/* <div */}
                {/* key={index} */}
                {/* data-index={index + 3} */}
                {/* className={`contact-card transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0' */}
                {/* }`} */}
                {/* style={{ transitionDelay: `${(index + 3) * 150}ms` }} */}
                {/* > */}
                {/* <Card className="bg-black/40 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500 hover:scale-105 relative overflow-hidden group cursor-pointer"> */}
                {/* <CardContent className="p-6 text-center"> */}
                {/* <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${social.color} bg-opacity-20 group-hover:scale-110 transition-transform duration-300 mb-4`}> */}
                {/* <SocialIcon className={`h-8 w-8 ${social.textColor}`} /> */}
                {/* </div> */}
                {/* <h4 className="text-white font-semibold text-lg mb-2">{social.label}</h4> */}
                {/* <div className="flex items-center justify-center space-x-2"> */}
                {/* <Badge className={`${social.bgColor} ${social.borderColor} ${social.textColor} border text-xs`}> */}
                {/* {social.followers} */}
                {/* </Badge> */}
                {/* <ExternalLink className="h-3 w-3 text-white/40" /> */}
                {/* </div> */}
                {/* </CardContent> */}
                {/*  */}
                {/* <!~~ Card glow effect ~~> */}
                {/* <div className={`absolute inset-0 rounded-lg bg-gradient-to-r ${social.color} opacity-0 group-hover:opacity-10 transition-all duration-500 pointer-events-none`}></div> */}
                {/* </Card> */}
                {/* </div> */}
                {/* ) */}
                {/* })} */}
                {/* </div> */}
                {/* </div> */}

                {/* Bottom CTA */}
                <div className="text-center">
                    <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 border border-white/10 inline-block">
                        <MessageSquare className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold text-white mb-4">Ready to Start Your Project?</h3>
                        <p className="text-white/70 mb-6 max-w-md mx-auto">
                            Let&apos;s discuss your ideas and turn them into reality. I&apos;m just a message away!
                        </p>
                        <div className="flex justify-center space-x-4">
                            <button
                                onClick={handleEmailClick}
                                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-xl hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 flex items-center space-x-2"
                            >
                                <Mail className="h-4 w-4" />
                                <span>Email Me</span>
                            </button>
                            <button
                                onClick={handlePhoneClick}
                                className="px-6 py-3 bg-white/5 backdrop-blur-sm border border-white/10 text-white font-semibold rounded-xl hover:scale-105 transition-all duration-300 hover:border-white/20 flex items-center space-x-2"
                            >
                                <Phone className="h-4 w-4" />
                                <span>Call Now</span>
                            </button>
                        </div>
                    </div>
                </div>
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
                .animation-delay-1000 {
                    animation-delay: 1000ms;
                }
                .animation-delay-2000 {
                    animation-delay: 2000ms;
                }
            `}</style>
        </section>
    )
}