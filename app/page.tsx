'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Menu, X, BookOpen, Brain, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react'
import { useState } from 'react'

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Brain className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">GROW-DEX</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <Link href="/features" className="text-sm hover:text-primary transition">
                Features
              </Link>
              <Link href="/how-it-works" className="text-sm hover:text-primary transition">
                How It Works
              </Link>
              <Link href="/about" className="text-sm hover:text-primary transition">
                About
              </Link>
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  Sign Up
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 border-t border-border">
              <Link href="/features" className="block py-2 text-sm hover:text-primary">
                Features
              </Link>
              <Link href="/how-it-works" className="block py-2 text-sm hover:text-primary">
                How It Works
              </Link>
              <Link href="/about" className="block py-2 text-sm hover:text-primary">
                About
              </Link>
              <div className="flex gap-2 mt-4">
                <Link href="/login" className="flex-1">
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Login
                  </Button>
                </Link>
                <Link href="/signup" className="flex-1">
                  <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                    Sign Up
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance leading-tight mb-6">
                AI Platform for Student Success
              </h1>
              <p className="text-lg text-muted-foreground mb-8 text-balance">
                Transform your academic journey with personalized study plans, career guidance, and AI-powered insights designed for your success.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/signup">
                  <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90">
                    Get Started
                  </Button>
                </Link>
                <Link href="/login?role=admin">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto bg-transparent"
                  >
                    Admin Login
                  </Button>
                </Link>
              </div>
            </div>

            {/* Hero Illustration */}
            <div className="hidden md:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur-xl" />
                <div className="relative bg-card rounded-2xl p-8 border border-border">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                        <BookOpen className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">Smart Study Planner</p>
                        <p className="text-sm text-muted-foreground">AI-generated schedules</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-secondary" />
                      </div>
                      <div>
                        <p className="font-semibold">Career Readiness</p>
                        <p className="text-sm text-muted-foreground">Track your progress</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                        <AlertCircle className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">Stress Tracker</p>
                        <p className="text-sm text-muted-foreground">Monitor wellness</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="bg-card/50 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The Challenges You Face</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Students today juggle multiple responsibilities without proper guidance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Academic Drift',
                description: 'Unclear which subjects need focus',
                icon: AlertCircle,
              },
              {
                title: 'Career Confusion',
                description: 'Uncertain about future path',
                icon: Brain,
              },
              {
                title: 'Stress & Burnout',
                description: 'Overwhelmed with workload',
                icon: TrendingUp,
              },
              {
                title: 'Lack of Guidance',
                description: 'No personalized direction',
                icon: BookOpen,
              },
            ].map((problem, i) => (
              <Card key={i} className="p-6 border-border hover:border-primary/50 transition">
                <problem.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-semibold mb-2">{problem.title}</h3>
                <p className="text-sm text-muted-foreground">{problem.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How GROW-DEX Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Simple workflow to transform your academic journey
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Input',
                description: 'Share your marks, goals, and stress levels',
              },
              {
                step: '02',
                title: 'Analyze',
                description: 'AI analyzes performance and predicts risks',
              },
              {
                step: '03',
                title: 'Generate',
                description: 'Get personalized study plans & roadmaps',
              },
              {
                step: '04',
                title: 'Track',
                description: 'Monitor progress with real-time insights',
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="bg-card border border-border rounded-xl p-8">
                  <div className="text-4xl font-bold text-primary/30 mb-4">{item.step}</div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute right-0 top-1/2 w-6 h-0.5 bg-gradient-to-r from-primary/50 to-transparent" style={{ right: '-24px' }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="bg-card/50 border-y border-border py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Key Features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to succeed
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Smart Study Planner',
                description: 'AI-generated timetables with deadline tracking and subject prioritization',
                icon: BookOpen,
              },
              {
                title: 'Stress & Workload Tracker',
                description: 'Weekly workload scores and burnout alerts to maintain wellness',
                icon: AlertCircle,
              },
              {
                title: 'Dynamic Skill Roadmap',
                description: 'Identify skill gaps and receive personalized course suggestions',
                icon: TrendingUp,
              },
              {
                title: 'Career Readiness Score',
                description: 'Resume analysis, skill-job matching, and placement readiness tracking',
                icon: CheckCircle,
              },
              {
                title: 'First Semester Navigator',
                description: 'College adaptation guide with time management tips for newcomers',
                icon: Brain,
              },
              {
                title: 'Campus Analytics (Admin)',
                description: 'Institutional dashboard with department performance and risk detection',
                icon: TrendingUp,
              },
            ].map((feature, i) => (
              <Card key={i} className="p-8 border-border hover:border-primary/50 hover:shadow-lg transition">
                <feature.icon className="w-8 h-8 text-secondary mb-4" />
                <h3 className="font-semibold mb-3 text-lg">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Growth?</h2>
          <p className="text-lg text-muted-foreground mb-8 text-balance">
            Join thousands of students using GROW-DEX to excel academically and build their future careers.
          </p>
          <Link href="/signup">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Start Your Growth Journey Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/50 border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Brain className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold">GROW-DEX</span>
              </div>
              <p className="text-sm text-muted-foreground">
                AI-powered student success platform
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/features" className="text-muted-foreground hover:text-foreground">Features</Link></li>
                <li><Link href="/how-it-works" className="text-muted-foreground hover:text-foreground">How It Works</Link></li>
                <li><Link href="/pricing" className="text-muted-foreground hover:text-foreground">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Users</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/for-students" className="text-muted-foreground hover:text-foreground">For Students</Link></li>
                <li><Link href="/for-institutions" className="text-muted-foreground hover:text-foreground">For Institutions</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="text-muted-foreground hover:text-foreground">About</Link></li>
                <li><Link href="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 GROW-DEX. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
