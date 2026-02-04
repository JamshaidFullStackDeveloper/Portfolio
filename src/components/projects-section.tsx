"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Star, Eye, GitFork, Sparkles, Smartphone, Server } from "lucide-react"
import { useEffect, useState, useRef } from "react"

export function ProjectsSection() {
    const [visibleProjects, setVisibleProjects] = useState<number[]>([])
    const [selectedCategory, setSelectedCategory] = useState("All")
    const sectionRef = useRef<HTMLElement>(null)

    const categories = ["All", "Web Apps", "AI/ML", "Mobile", "Backend"]

    const projects = [
        {
            title: "AI Chatbot Development",
            description: "Built intelligent chatbots using Python, OpenAI APIs, and LangChain, capable of handling dynamic conversations, context retention, and API integration.",
            technologies: ["Python", "OpenAI", "LangChain", "FastAPI"],
            image: "images/projects/ui-chatbot.png",
            github: "#",
            demo: "#",
            category: "AI/ML",
            featured: true,
            stats: { stars: 42, forks: 15, views: "2.1k" }
        },
        {
            title: "Construction Management System",
            description: "Developed a project tracking system using Next.js, TypeScript, ShadCN UI, Zustand, and Firebase, supporting Super Admin and Company Admin roles.",
            technologies: ["Next.js", "TypeScript", "ShadCN UI", "Zustand", "Firebase"],
            image: "/images/projects/construction.png",
            github: "#",
            demo: "#",
            category: "Web Apps",
            featured: true,
            stats: { stars: 38, forks: 12, views: "1.8k" }
        },
        {
            title: "BarakahVault - Investment Platform",
            description: "Built with React.js, ShadCN UI, Redux Toolkit, Firebase, and Socket.io. Includes Investor and Admin panels supporting cycle-based investments.",
            technologies: ["React.js", "Redux Toolkit", "Firebase", "Socket.io"],
            image: "images/projects/BarakahVault.png",
            github: "#",
            demo: "#",
            category: "Web Apps",
            featured: false,
            stats: { stars: 29, forks: 8, views: "1.2k" }
        },
        {
            title: "911 Limo - Ride Management",
            description: "Designed a real-time limo ride admin panel using React, Redux Toolkit, Firebase, Socket.io, ShadCN UI, and Tailwind CSS.",
            technologies: ["React", "Redux Toolkit", "Socket.io", "Tailwind CSS"],
            image: "images/projects/Limo.png",
            github: "#",
            demo: "#",
            category: "Web Apps",
            featured: false,
            stats: { stars: 34, forks: 11, views: "1.5k" }
        },
        {
            title: "IP Station - Research Dashboard",
            description: "Developed a global IP analytics platform using React, ShadCN UI, Redux Toolkit, and Tailwind CSS with real-time trademark/patent search.",
            technologies: ["React", "ShadCN UI", "Redux Toolkit", "Tailwind CSS"],
            image: "images/projects/ipPilot.png",
            github: "#",
            demo: "#",
            category: "Web Apps",
            featured: false,
            stats: { stars: 25, forks: 6, views: "980" }
        },
        {
            title: "Knowroo - Educational Platform",
            description: "Created an educational admin system with React.js, MUI, Redux Toolkit, Axios, and Firebase supporting role-based dashboards.",
            technologies: ["React.js", "MUI", "Redux Toolkit", "Firebase"],
            image: "images/projects/knowroo.png",
            github: "#",
            demo: "#",
            category: "Web Apps",
            featured: false,
            stats: { stars: 31, forks: 9, views: "1.3k" }
        },
    ]

    const filteredProjects = selectedCategory === "All"
        ? projects
        : projects.filter(project => project.category === selectedCategory)

    // Intersection Observer for scroll animations
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = parseInt(entry.target.getAttribute('data-index') || '0')
                        setVisibleProjects(prev => [...new Set([...prev, index])])
                    }
                })
            },
            { threshold: 0.2 }
        )

        const projectCards = document.querySelectorAll('.project-card')
        projectCards.forEach(card => observer.observe(card))

        return () => observer.disconnect()
    }, [filteredProjects])

    const getTechColor = (tech: string) => {
        const colors: { [key: string]: string } = {
            "React": "bg-blue-500/20 text-blue-300 border-blue-500/30",
            "React.js": "bg-blue-500/20 text-blue-300 border-blue-500/30",
            "Next.js": "bg-gray-500/20 text-gray-300 border-gray-500/30",
            "TypeScript": "bg-blue-600/20 text-blue-400 border-blue-600/30",
            "Python": "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
            "Firebase": "bg-orange-500/20 text-orange-300 border-orange-500/30",
            "Redux Toolkit": "bg-purple-500/20 text-purple-300 border-purple-500/30",
            "Socket.io": "bg-green-500/20 text-green-300 border-green-500/30",
            "Tailwind CSS": "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
            "OpenAI": "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
            "LangChain": "bg-violet-500/20 text-violet-300 border-violet-500/30"
        }
        return colors[tech] || "bg-gray-500/20 text-gray-300 border-gray-500/30"
    }

    const ComingSoonCard = ({ category }: { category: string }) => {
        const icon = category === "Mobile" ? <Smartphone className="h-16 w-16 text-blue-400 animate-bounce" /> : <Server className="h-16 w-16 text-purple-400 animate-bounce" />
        const title = category === "Mobile" ? "Mobile Apps" : "Backend Solutions"
        const subtitle = category === "Mobile" ? "Revolutionary mobile experiences in React Native coming soon!" : "Scalable backend APIs with Python & FastAPI launching soon!"

        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="relative mb-6">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl animate-pulse"></div>
                    {icon}
                </div>
                <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x bg-300%">
                    {title}
                </h3>
                <p className="text-xl text-white/80 mb-6 max-w-md leading-relaxed">
                    {subtitle}
                </p>
                <div className="flex items-center gap-2 text-yellow-400 mb-8 animate-pulse">
                    <Sparkles className="h-5 w-5" />
                    <span className="text-lg font-semibold">Launching Soon!</span>
                    <Sparkles className="h-5 w-5" />
                </div>
                <Button
                    size="lg"
                    className="group bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 border-0 px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-2xl shadow-blue-500/25"
                >
                    Stay Tuned
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </Button>
            </div>
        )
    }

    return (
        <section ref={sectionRef} id="projects" className="py-24 relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-purple-900/20 to-blue-900/20"></div>
            <div className="absolute top-32 left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-32 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Enhanced Header */}
                <div className="text-center mb-20">
                    <div className="relative inline-block mb-8">
                        <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x bg-300%">
                            Featured Projects
                        </h2>
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent opacity-30 blur-lg animate-gradient-x bg-300%">
                            Featured Projects
                        </div>
                        {/* Floating sparkles */}
                        <Sparkles className="absolute -top-4 -right-8 h-6 w-6 text-yellow-400 animate-pulse" />
                        <Sparkles className="absolute -bottom-2 -left-6 h-4 w-4 text-blue-400 animate-pulse animation-delay-500" />
                    </div>

                    {/* Animated underline */}
                    <div className="relative w-32 h-1 mx-auto mb-6">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-sm opacity-50"></div>
                    </div>

                    <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
                        Explore my portfolio of innovative projects, showcasing expertise in
                        <span className="text-blue-300 font-semibold"> modern web development</span>,
                        <span className="text-purple-300 font-semibold"> AI integration</span>, and
                        <span className="text-cyan-300 font-semibold"> scalable solutions</span>.
                    </p>
                </div>

                {/* Category Filter */}
                <div className="flex justify-center mb-16">
                    <div className="flex flex-wrap gap-3 p-2 bg-black/30 backdrop-blur-xl rounded-2xl border border-white/10">
                        {categories.map((category, index) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${selectedCategory === category
                                    ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25"
                                    : "text-white/70 hover:text-white hover:bg-white/10"
                                    }`}
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Conditional Content */}
                {selectedCategory === "Mobile" || selectedCategory === "Backend" ? (
                    <ComingSoonCard category={selectedCategory} />
                ) : (
                    <>
                        {/* Projects Grid */}
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredProjects.map((project, index) => (
                                <div
                                    key={index}
                                    data-index={index}
                                    className={`project-card group transform transition-all duration-700 ${visibleProjects.includes(index)
                                        ? 'translate-y-0 opacity-100'
                                        : 'translate-y-16 opacity-0'
                                        }`}
                                    style={{ transitionDelay: `${index * 150}ms` }}
                                >
                                    <Card className="h-full bg-black/40 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-blue-500/20 relative overflow-hidden">
                                        {/* Featured badge */}
                                        {project.featured && (
                                            <div className="absolute top-4 right-4 z-10">
                                                <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black text-xs font-bold px-3 py-1 rounded-full flex items-center">
                                                    <Star className="h-3 w-3 mr-1" />
                                                    FEATURED
                                                </div>
                                            </div>
                                        )}

                                        {/* Project Image */}
                                        <div className="relative overflow-hidden rounded-t-lg h-48">
                                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20"></div>
                                            <img
                                                src={project.image || "/placeholder.svg"}
                                                alt={project.title}
                                                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

                                            {/* Hover overlay with stats */}
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                                                <div className="bg-black/80 backdrop-blur-md rounded-xl p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                                    <div className="flex space-x-4 text-white/80 text-sm">
                                                        <div className="flex items-center">
                                                            <Star className="h-4 w-4 mr-1 text-yellow-400" />
                                                            {project.stats.stars}
                                                        </div>
                                                        <div className="flex items-center">
                                                            <GitFork className="h-4 w-4 mr-1 text-blue-400" />
                                                            {project.stats.forks}
                                                        </div>
                                                        <div className="flex items-center">
                                                            <Eye className="h-4 w-4 mr-1 text-green-400" />
                                                            {project.stats.views}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <CardHeader className="pb-3">
                                            <CardTitle className="text-xl text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                                                {project.title}
                                            </CardTitle>
                                            <CardDescription className="text-white/70 leading-relaxed">
                                                {project.description}
                                            </CardDescription>
                                        </CardHeader>

                                        <CardContent className="space-y-6 flex-1 flex flex-col">
                                            {/* Technologies */}
                                            <div className="flex flex-wrap gap-2 flex-1">
                                                {project.technologies.map((tech, techIndex) => (
                                                    <Badge
                                                        key={techIndex}
                                                        className={`text-xs font-medium border ${getTechColor(tech)} hover:scale-105 transition-transform duration-200`}
                                                    >
                                                        {tech}
                                                    </Badge>
                                                ))}
                                            </div>

                                            {/* Action buttons */}
                                            {/* <div className="flex gap-3 mt-auto"> */}
                                            {/* <Button */}
                                            {/* size="sm" */}
                                            {/* variant="outline" */}
                                            {/* className="flex-1 group/btn bg-transparent border-white/20 text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300" */}
                                            {/* > */}
                                            {/* <Github className="mr-2 h-4 w-4 group-hover/btn:rotate-12 transition-transform duration-300" /> */}
                                            {/* Code */}
                                            {/* </Button> */}
                                            {/* <Button */}
                                            {/* size="sm" */}
                                            {/* className="flex-1 group/btn bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 border-0 transition-all duration-300 hover:scale-105" */}
                                            {/* > */}
                                            {/* <ExternalLink className="mr-2 h-4 w-4 group-hover/btn:scale-110 transition-transform duration-300" /> */}
                                            {/* Demo */}
                                            {/* </Button> */}
                                            {/* </div> */}
                                        </CardContent>

                                        {/* Card glow effect */}
                                        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-all duration-500 pointer-events-none"></div>
                                    </Card>
                                </div>
                            ))}
                        </div>

                        {/* View More Button */}
                        <div className="text-center mt-16">
                            <Button
                                size="lg"
                                className="group bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 border-0 px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-2xl shadow-blue-500/25"
                            >
                                <Github className="mr-3 h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                                View All Projects on GitHub
                                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                            </Button>
                        </div>
                    </>
                )}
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
                .animation-delay-500 {
                    animation-delay: 500ms;
                }
                .animation-delay-2000 {
                    animation-delay: 2000ms;
                }
            `}</style>
        </section>
    )
}