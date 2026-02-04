"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useEffect, useState, useRef } from "react"
import {
    Code,
    Palette,
    Database,
    Zap,
    Bot,
    Settings,
    Smartphone,
    ChevronRight,
    Star,
    TrendingUp,
    Server,
    TestTube,
    Layers
} from "lucide-react"

export function SkillsSection() {
    const [visibleCategories, setVisibleCategories] = useState<number[]>([])
    const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)
    const [selectedCategory, setSelectedCategory] = useState<number | null>(null)
    const sectionRef = useRef<HTMLElement>(null)

    const skillCategories = [
        {
            title: "Frontend Development",
            icon: Code,
            skills: [
                { name: "React.js", level: 95, experience: "2+ years" },
                { name: "Next.js", level: 90, experience: "2+ years" },
                { name: "TypeScript", level: 85, experience: "1.5+ years" },
                { name: "JavaScript (ES6+)", level: 95, experience: "3+ years" },
                { name: "HTML5 & Semantic", level: 98, experience: "3+ years" },
                { name: "CSS3 & Animations", level: 92, experience: "3+ years" },
                { name: "Vue.js", level: 75, experience: "6+ months" },
                { name: "Svelte", level: 70, experience: "3+ months" }
            ],
            color: "from-blue-500 to-cyan-500",
            bgColor: "bg-blue-500/10",
            borderColor: "border-blue-500/20",
            textColor: "text-blue-400",
            count: 8
        },
        {
            title: "UI/UX Libraries",
            icon: Palette,
            skills: [
                { name: "Tailwind CSS", level: 95, experience: "2+ years" },
                { name: "ShadCN UI", level: 90, experience: "1+ year" },
                { name: "Material-UI (MUI)", level: 85, experience: "1.5+ years" },
                { name: "Bootstrap 5", level: 80, experience: "2+ years" },
                { name: "Chakra UI", level: 78, experience: "1+ year" },
                { name: "Ant Design", level: 75, experience: "6+ months" },
                { name: "Framer Motion", level: 82, experience: "1+ year" }
            ],
            color: "from-purple-500 to-pink-500",
            bgColor: "bg-purple-500/10",
            borderColor: "border-purple-500/20",
            textColor: "text-purple-400",
            count: 7
        },
        {
            title: "State Management",
            icon: Database,
            skills: [
                { name: "Redux Toolkit", level: 90, experience: "1.5+ years" },
                { name: "Zustand", level: 85, experience: "1+ year" },
                { name: "Context API", level: 88, experience: "2+ years" },
                { name: "React Query", level: 80, experience: "8+ months" },
                { name: "SWR", level: 75, experience: "6+ months" },
                { name: "MobX", level: 70, experience: "3+ months" }
            ],
            color: "from-green-500 to-emerald-500",
            bgColor: "bg-green-500/10",
            borderColor: "border-green-500/20",
            textColor: "text-green-400",
            count: 6
        },
        {
            title: "Backend & Database",
            icon: Server,
            skills: [
                { name: "Node.js & Express", level: 80, experience: "1+ year" },
                { name: "MongoDB & Mongoose", level: 78, experience: "1+ year" },
                { name: "Firebase (Firestore)", level: 88, experience: "1.5+ years" },
                { name: "Python & Django", level: 82, experience: "1+ year" },
                { name: "FastAPI & REST", level: 75, experience: "8+ months" },
                { name: "PostgreSQL", level: 70, experience: "6+ months" },
                { name: "MySQL", level: 72, experience: "6+ months" },
                { name: "Prisma ORM", level: 75, experience: "8+ months" }
            ],
            color: "from-orange-500 to-red-500",
            bgColor: "bg-orange-500/10",
            borderColor: "border-orange-500/20",
            textColor: "text-orange-400",
            count: 8
        },
        {
            title: "Real-time & APIs",
            icon: Zap,
            skills: [
                { name: "Socket.io", level: 85, experience: "1+ year" },
                { name: "RESTful APIs", level: 90, experience: "2+ years" },
                { name: "GraphQL (Apollo)", level: 70, experience: "6+ months" },
                { name: "Axios & Fetch", level: 92, experience: "2+ years" },
                { name: "WebSockets", level: 80, experience: "1+ year" },
                { name: "JWT Authentication", level: 85, experience: "1.5+ years" },
                { name: "OAuth 2.0", level: 75, experience: "8+ months" }
            ],
            color: "from-cyan-500 to-blue-500",
            bgColor: "bg-cyan-500/10",
            borderColor: "border-cyan-500/20",
            textColor: "text-cyan-400",
            count: 7
        },
        {
            title: "AI & Automation",
            icon: Bot,
            skills: [
                { name: "OpenAI APIs", level: 88, experience: "1+ year" },
                { name: "LangChain", level: 85, experience: "8+ months" },
                { name: "Chatbot Development", level: 90, experience: "1+ year" },
                { name: "Python Automation", level: 82, experience: "1+ year" },
                { name: "Machine Learning Basics", level: 75, experience: "6+ months" },
                { name: "TensorFlow.js", level: 70, experience: "3+ months" },
                { name: "NLP with Hugging Face", level: 72, experience: "6+ months" }
            ],
            color: "from-pink-500 to-violet-500",
            bgColor: "bg-pink-500/10",
            borderColor: "border-pink-500/20",
            textColor: "text-pink-400",
            count: 7
        },
        {
            title: "Tools & Platforms",
            icon: Settings,
            skills: [
                { name: "Git & GitHub", level: 92, experience: "2+ years" },
                { name: "Vercel & Deployment", level: 88, experience: "1.5+ years" },
                { name: "Netlify & CI/CD", level: 85, experience: "1+ year" },
                { name: "VS Code & Extensions", level: 95, experience: "3+ years" },
                { name: "Postman & API Testing", level: 90, experience: "2+ years" },
                { name: "Docker Basics", level: 70, experience: "3+ months" },
                { name: "Figma for Dev", level: 80, experience: "1+ year" },
                { name: "Jira & Agile", level: 75, experience: "8+ months" }
            ],
            color: "from-indigo-500 to-blue-500",
            bgColor: "bg-indigo-500/10",
            borderColor: "border-indigo-500/20",
            textColor: "text-indigo-400",
            count: 8
        },
        {
            title: "Mobile Development",
            icon: Smartphone,
            skills: [
                { name: "React Native", level: 75, experience: "6+ months" },
                { name: "Expo CLI", level: 70, experience: "6+ months" },
                { name: "Mobile UI/UX Design", level: 80, experience: "1+ year" },
                { name: "Flutter Basics", level: 65, experience: "3+ months" },
                { name: "SwiftUI", level: 60, experience: "2+ months" },
                { name: "Kotlin/Android", level: 62, experience: "2+ months" }
            ],
            color: "from-teal-500 to-green-500",
            bgColor: "bg-teal-500/10",
            borderColor: "border-teal-500/20",
            textColor: "text-teal-400",
            count: 6
        },
        {
            title: "Testing & Quality",
            icon: TestTube,
            skills: [
                { name: "Jest & React Testing", level: 82, experience: "1+ year" },
                { name: "Cypress E2E", level: 78, experience: "8+ months" },
                { name: "Unit Testing", level: 85, experience: "1.5+ years" },
                { name: "Playwright", level: 70, experience: "6+ months" },
                { name: "Code Coverage", level: 75, experience: "8+ months" }
            ],
            color: "from-rose-500 to-red-500",
            bgColor: "bg-rose-500/10",
            borderColor: "border-rose-500/20",
            textColor: "text-rose-400",
            count: 5
        },
        {
            title: "DevOps & Cloud",
            icon: Layers,
            skills: [
                { name: "AWS Basics", level: 70, experience: "6+ months" },
                { name: "Heroku Deployment", level: 75, experience: "8+ months" },
                { name: "Docker & Containers", level: 68, experience: "3+ months" },
                { name: "Kubernetes Intro", level: 60, experience: "2+ months" },
                { name: "CI/CD Pipelines", level: 72, experience: "6+ months" },
                { name: "Cloudflare", level: 80, experience: "1+ year" }
            ],
            color: "from-lime-500 to-emerald-500",
            bgColor: "bg-lime-500/10",
            borderColor: "border-lime-500/20",
            textColor: "text-lime-400",
            count: 6
        }
    ]

    // Intersection Observer for scroll animations
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = parseInt(entry.target.getAttribute('data-index') || '0')
                        setVisibleCategories(prev => [...new Set([...prev, index])])
                    }
                })
            },
            { threshold: 0.2 }
        )

        const skillCards = document.querySelectorAll('.skill-card')
        skillCards.forEach(card => observer.observe(card))

        return () => observer.disconnect()
    }, [])

    const getSkillLevelColor = (level: number) => {
        if (level >= 90) return "bg-green-400"
        if (level >= 80) return "bg-blue-400"
        if (level >= 70) return "bg-yellow-400"
        return "bg-gray-400"
    }

    const totalSkills = skillCategories.reduce((sum, category) => sum + category.count, 0)

    const handleGetInTouch = () => {
        window.open('https://mail.google.com/mail/?view=cm&to=jamshaidaliofficial992@gmail.com', '_blank')
    }

    return (
        <section ref={sectionRef} id="skills" className="py-24 relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-indigo-900/20 to-purple-900/20"></div>
            <div className="absolute top-40 left-16 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-40 right-16 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Enhanced Header */}
                <div className="text-center mb-20">
                    <div className="relative inline-block mb-8">
                        <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x bg-300%">
                            Skills & Technologies
                        </h2>
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent opacity-30 blur-lg animate-gradient-x bg-300%">
                            Skills & Technologies
                        </div>
                    </div>

                    {/* Animated underline */}
                    <div className="relative w-32 h-1 mx-auto mb-6">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-sm opacity-50"></div>
                    </div>

                    <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-8">
                        A comprehensive toolkit of <span className="text-blue-300 font-semibold">{totalSkills}+ technologies</span> and tools
                        I use to bring innovative ideas to life and create exceptional digital experiences.
                    </p>

                    {/* Stats Overview */}
                    <div className="flex justify-center space-x-8 text-center">
                        <div className="group">
                            <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                                {skillCategories.length}
                            </div>
                            <div className="text-white/60 text-sm">Categories</div>
                        </div>
                        <div className="group">
                            <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                {totalSkills}+
                            </div>
                            <div className="text-white/60 text-sm">Technologies</div>
                        </div>
                        <div className="group">
                            <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                                2+
                            </div>
                            <div className="text-white/60 text-sm">Years Exp</div>
                        </div>
                    </div>
                </div>

                {/* Skills Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {skillCategories.map((category, categoryIndex) => {
                        const Icon = category.icon
                        const isVisible = visibleCategories.includes(categoryIndex)
                        const isSelected = selectedCategory === categoryIndex

                        return (
                            <div
                                key={categoryIndex}
                                data-index={categoryIndex}
                                className={`skill-card group transform transition-all duration-700 cursor-pointer ${isVisible
                                    ? 'translate-y-0 opacity-100'
                                    : 'translate-y-16 opacity-0'
                                    } ${isSelected ? 'scale-105' : ''}`}
                                style={{ transitionDelay: `${categoryIndex * 150}ms` }}
                                onClick={() => setSelectedCategory(isSelected ? null : categoryIndex)}
                            >
                                <Card className={`h-full bg-black/40 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500 group-hover:scale-105 relative overflow-hidden ${isSelected ? 'ring-2 ring-blue-400/50' : ''
                                    }`}>
                                    {/* Card header with icon */}
                                    <CardHeader className="pb-4 relative">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className={`p-3 rounded-xl bg-gradient-to-r ${category.color} bg-opacity-20 group-hover:scale-110 transition-transform duration-300`}>
                                                <Icon className={`h-6 w-6 ${category.textColor}`} />
                                            </div>
                                            <div className="flex items-center space-x-1">
                                                <span className={`text-2xl font-bold ${category.textColor}`}>
                                                    {category.count}
                                                </span>
                                                <TrendingUp className={`h-4 w-4 ${category.textColor} opacity-60`} />
                                            </div>
                                        </div>

                                        <CardTitle className={`text-lg text-white group-hover:${category.textColor} transition-colors duration-300 flex items-center justify-between`}>
                                            {category.title}
                                            <ChevronRight className={`h-4 w-4 transition-transform duration-300 ${isSelected ? 'rotate-90' : 'group-hover:translate-x-1'
                                                }`} />
                                        </CardTitle>
                                    </CardHeader>

                                    <CardContent className="space-y-4">
                                        {/* Skills with progress bars - Aligned in grid for better layout */}
                                        <div className="space-y-3">
                                            {category.skills.slice(0, isSelected ? category.skills.length : 3).map((skill, skillIndex) => (
                                                <div
                                                    key={skillIndex}
                                                    className="group/skill relative flex items-center justify-between w-full"
                                                    onMouseEnter={() => setHoveredSkill(skill.name)}
                                                    onMouseLeave={() => setHoveredSkill(null)}
                                                >
                                                    <div className="flex-1 pr-4">
                                                        <Badge
                                                            className={`${category.bgColor} ${category.borderColor} ${category.textColor} border hover:scale-105 transition-all duration-200 text-xs font-medium cursor-pointer relative flex-shrink-0`}
                                                        >
                                                            {skill.name}
                                                            {hoveredSkill === skill.name && (
                                                                <div className="absolute top-8 left-0 bg-black/90 backdrop-blur-md text-white px-2 py-1 rounded text-xs whitespace-nowrap border border-white/10 z-10">
                                                                    {skill.experience} • {skill.level}% proficient
                                                                </div>
                                                            )}
                                                        </Badge>
                                                    </div>
                                                    <div className="flex items-center space-x-2 w-20">
                                                        <Star className="h-3 w-3 text-yellow-400 flex-shrink-0" />
                                                        <span className="text-xs text-white/60 flex-shrink-0">{skill.level}%</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Show more indicator */}
                                        {!isSelected && category.skills.length > 3 && (
                                            <div className="text-center">
                                                <span className="text-xs text-white/50">
                                                    +{category.skills.length - 3} more skills
                                                </span>
                                            </div>
                                        )}
                                    </CardContent>

                                    {/* Card glow effect */}
                                    <div className={`absolute inset-0 rounded-lg bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-10 transition-all duration-500 pointer-events-none`}></div>

                                    {/* Selected indicator */}
                                    {isSelected && (
                                        <div className={`absolute top-2 right-2 w-3 h-3 rounded-full bg-gradient-to-r ${category.color} animate-pulse`}></div>
                                    )}
                                </Card>
                            </div>
                        )
                    })}
                </div>

                {/* Bottom CTA */}
                <div className="text-center mt-10">
                    <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 border border-white/10 inline-block">
                        <h3 className="text-2xl font-bold text-white mb-4">Ready to collaborate?</h3>
                        <p className="text-white/70 mb-6 max-w-md">
                            Let&apos;s discuss how these technologies can bring your project to life.
                        </p>
                        <button
                            onClick={handleGetInTouch}
                            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-xl hover:scale-105 transition-transform duration-300 hover:shadow-lg hover:shadow-blue-500/25 cursor-pointer"
                        >
                            Get In Touch
                        </button>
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
            `}</style>
        </section>
    )
}