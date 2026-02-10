'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { LogOut, Menu, X, BarChart3, BookOpen, TrendingUp, AlertCircle, CheckCircle, Zap } from 'lucide-react'
import { useState } from 'react'

export default function StudentDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [showWelcome, setShowWelcome] = useState(true)

  // Mock data
  const studentData = {
    name: 'Aarav Kumar',
    email: 'aarav.kumar@university.edu',
    gpa: 3.7,
    careerReadiness: 78,
    stressLevel: 45,
    semester: 4,
    upcomingDeadlines: [
      { subject: 'Data Structures', daysLeft: 3, importance: 'high' },
      { subject: 'Physics Project', daysLeft: 7, importance: 'medium' },
      { subject: 'Literature Essay', daysLeft: 10, importance: 'low' },
    ],
  }

  const getStressColor = (level: number) => {
    if (level < 30) return 'text-green-600'
    if (level < 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getStressBg = (level: number) => {
    if (level < 30) return 'bg-green-50'
    if (level < 60) return 'bg-yellow-50'
    return 'bg-red-50'
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Zap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">GROW-DEX</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{studentData.name}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.location.href = '/'}
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`fixed lg:static inset-y-0 left-0 w-64 bg-card border-r border-border transform transition-transform ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          style={{ top: '64px' }}
        >
          <div className="p-6 space-y-4">
            <Link href="/dashboard/student" className="block">
              <Button variant="ghost" className="w-full justify-start bg-primary/10 text-primary hover:bg-primary/20">
                <BarChart3 className="w-4 h-4 mr-2" />
                Overview
              </Button>
            </Link>
            <Link href="/dashboard/student/planner" className="block">
              <Button variant="ghost" className="w-full justify-start hover:bg-accent/10">
                <BookOpen className="w-4 h-4 mr-2" />
                Study Planner
              </Button>
            </Link>
            <Link href="/dashboard/student/skills" className="block">
              <Button variant="ghost" className="w-full justify-start hover:bg-accent/10">
                <TrendingUp className="w-4 h-4 mr-2" />
                Skills
              </Button>
            </Link>
            <Link href="/dashboard/student/career" className="block">
              <Button variant="ghost" className="w-full justify-start hover:bg-accent/10">
                <CheckCircle className="w-4 h-4 mr-2" />
                Career
              </Button>
            </Link>
            <Link href="/dashboard/student/wellness" className="block">
              <Button variant="ghost" className="w-full justify-start hover:bg-accent/10">
                <AlertCircle className="w-4 h-4 mr-2" />
                Wellness
              </Button>
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {/* Welcome Alert */}
          {showWelcome && (
            <div className="mb-6 p-4 bg-secondary/10 border border-secondary/30 rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-secondary" />
                <div>
                  <p className="font-semibold text-sm">Welcome back, {studentData.name}!</p>
                  <p className="text-xs text-muted-foreground">You're on track for an excellent semester</p>
                </div>
              </div>
              <button onClick={() => setShowWelcome(false)} className="text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Your Growth Dashboard</h1>
            <p className="text-muted-foreground">Semester {studentData.semester} • Track your academic journey and progress</p>
          </div>

          {/* Key Metrics */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <Card className="p-6 border-border hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase mb-1">Current GPA</p>
                  <p className="text-4xl font-bold text-primary">{studentData.gpa}</p>
                </div>
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
                  <BarChart3 className="w-7 h-7 text-primary" />
                </div>
              </div>
              <div className="text-xs text-green-600 font-semibold flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> 0.2 this semester
              </div>
            </Card>

            <Card className="p-6 border-border hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase mb-1">Career Ready</p>
                  <p className="text-4xl font-bold text-secondary">{studentData.careerReadiness}%</p>
                </div>
                <div className="w-14 h-14 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <TrendingUp className="w-7 h-7 text-secondary" />
                </div>
              </div>
              <Progress value={studentData.careerReadiness} className="h-2 mt-2" />
            </Card>

            <Card className="p-6 border-border hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase mb-1">Stress Level</p>
                  <p className={`text-4xl font-bold ${getStressColor(studentData.stressLevel)}`}>{studentData.stressLevel}%</p>
                </div>
                <div className={`w-14 h-14 rounded-lg ${getStressBg(studentData.stressLevel)} flex items-center justify-center`}>
                  <AlertCircle className={`w-7 h-7 ${getStressColor(studentData.stressLevel)}`} />
                </div>
              </div>
              <Progress value={studentData.stressLevel} className="h-2 mt-2" />
            </Card>

            <Card className="p-6 border-border hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase mb-1">Study Streak</p>
                  <p className="text-4xl font-bold text-secondary">15</p>
                </div>
                <div className="w-14 h-14 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Zap className="w-7 h-7 text-secondary" />
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Days in a row</p>
            </Card>
          </div>

          {/* Main Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Larger Cards */}
            <div className="lg:col-span-2 space-y-8">
              {/* Performance Overview */}
              <Card className="p-8 border-border">
                <h2 className="text-2xl font-bold mb-6">Performance Overview</h2>
                <div className="space-y-6">
                  {[
                    { subject: 'Data Structures', score: 92, progress: 92 },
                    { subject: 'Database Management', score: 88, progress: 88 },
                    { subject: 'Web Development', score: 85, progress: 85 },
                    { subject: 'Operating Systems', score: 78, progress: 78 },
                  ].map((item) => (
                    <div key={item.subject}>
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold">{item.subject}</p>
                        <p className="text-sm font-semibold text-primary">{item.score}%</p>
                      </div>
                      <Progress value={item.progress} className="h-2" />
                    </div>
                  ))}
                </div>
              </Card>

              {/* Upcoming Deadlines */}
              <Card className="p-8 border-border">
                <h2 className="text-2xl font-bold mb-6">Upcoming Deadlines</h2>
                <div className="space-y-4">
                  {[
                    { task: 'Data Structures Assignment', date: 'Tomorrow', priority: 'high' },
                    { task: 'Database Project Submission', date: 'In 5 days', priority: 'medium' },
                    { task: 'Web Dev Final Project', date: 'In 2 weeks', priority: 'medium' },
                    { task: 'OS Exam Preparation', date: 'In 3 weeks', priority: 'low' },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4 bg-card/50 rounded-lg border border-border hover:border-primary/50 transition"
                    >
                      <div>
                        <p className="font-semibold">{item.task}</p>
                        <p className="text-sm text-muted-foreground">{item.date}</p>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.priority === 'high' ? 'bg-red-100 text-red-800' :
                        item.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {item.priority}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Quick Actions */}
              <Card className="p-8 border-border">
                <h2 className="text-xl font-bold mb-6">Quick Actions</h2>
                <div className="space-y-3">
                  <Button className="w-full justify-start bg-primary hover:bg-primary/90">
                    <BookOpen className="w-4 h-4 mr-2" />
                    View Study Plan
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Update Skills
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Career Guidance
                  </Button>
                </div>
              </Card>

              {/* Recommended Actions */}
              <Card className="p-8 border-border">
                <h2 className="text-xl font-bold mb-6">AI Insights</h2>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                    <p className="text-sm font-semibold text-primary mb-1">Focus on DSA</p>
                    <p className="text-xs text-primary/80">Your performance in Data Structures is strong. Maintain this momentum!</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/10 border border-secondary/20">
                    <p className="text-sm font-semibold text-secondary mb-1">Improve Web Dev</p>
                    <p className="text-xs text-secondary/80">Consider dedicating 2-3 extra hours weekly to strengthen your web development skills.</p>
                  </div>
                  <div className="p-4 rounded-lg bg-yellow-100/30 border border-yellow-600/20">
                    <p className="text-sm font-semibold text-yellow-800 mb-1">Balance Workload</p>
                    <p className="text-xs text-yellow-700">Your stress level is rising. Try scheduling 30 min breaks between study sessions.</p>
                  </div>
                </div>
              </Card>

              {/* Skills Summary */}
              <Card className="p-8 border-border">
                <h2 className="text-xl font-bold mb-6">Top Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'JavaScript', 'Database Design', 'Problem Solving', 'Leadership'].map((skill) => (
                    <div
                      key={skill}
                      className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
