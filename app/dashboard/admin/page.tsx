'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { LogOut, Menu, X, BarChart3, Users, TrendingUp, AlertCircle, Zap } from 'lucide-react'
import { useState } from 'react'

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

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
            <span className="text-sm text-muted-foreground">Admin Dashboard</span>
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
            <Link href="/dashboard/admin" className="block">
              <Button variant="ghost" className="w-full justify-start bg-primary/10 text-primary hover:bg-primary/20">
                <BarChart3 className="w-4 h-4 mr-2" />
                Overview
              </Button>
            </Link>
            <Link href="/dashboard/admin/analytics" className="block">
              <Button variant="ghost" className="w-full justify-start hover:bg-accent/10">
                <TrendingUp className="w-4 h-4 mr-2" />
                Analytics
              </Button>
            </Link>
            <Link href="/dashboard/admin/alerts" className="block">
              <Button variant="ghost" className="w-full justify-start hover:bg-accent/10">
                <AlertCircle className="w-4 h-4 mr-2" />
                Risk Alerts
              </Button>
            </Link>
            <Link href="/dashboard/admin/students" className="block">
              <Button variant="ghost" className="w-full justify-start hover:bg-accent/10">
                <Users className="w-4 h-4 mr-2" />
                Students
              </Button>
            </Link>
            <Link href="/dashboard/admin/feedback" className="block">
              <Button variant="ghost" className="w-full justify-start hover:bg-accent/10">
                <BarChart3 className="w-4 h-4 mr-2" />
                Feedback
              </Button>
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Campus Intelligence Dashboard</h1>
            <p className="text-muted-foreground">Institution Overview • Real-time Analytics</p>
          </div>

          {/* Key Metrics */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <Card className="p-6 border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Students</p>
                  <p className="text-3xl font-bold">2,847</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div className="mt-4 text-sm text-green-600">
                ↑ 12% this semester
              </div>
            </Card>

            <Card className="p-6 border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Average GPA</p>
                  <p className="text-3xl font-bold">3.42</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-secondary" />
                </div>
              </div>
              <div className="mt-4 text-sm text-green-600">
                ↑ 0.15 improvement
              </div>
            </Card>

            <Card className="p-6 border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">At-Risk Students</p>
                  <p className="text-3xl font-bold">342</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-red-100/50 flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
              </div>
              <div className="mt-4 text-sm text-red-600">
                ↑ 23 new alerts
              </div>
            </Card>

            <Card className="p-6 border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Placement Ready</p>
                  <p className="text-3xl font-bold">1,923</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-green-100/50 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="mt-4 text-sm text-green-600">
                67.6% of students
              </div>
            </Card>
          </div>

          {/* Main Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Department Performance */}
              <Card className="p-8 border-border">
                <h2 className="text-2xl font-bold mb-6">Department Performance</h2>
                <div className="space-y-6">
                  {[
                    { dept: 'Computer Science', avg: 3.65, students: 342, atRisk: 28 },
                    { dept: 'Electronics Engineering', avg: 3.42, students: 298, atRisk: 35 },
                    { dept: 'Mechanical Engineering', avg: 3.28, students: 276, atRisk: 48 },
                    { dept: 'Civil Engineering', avg: 3.35, students: 312, atRisk: 42 },
                  ].map((item) => (
                    <div key={item.dept} className="p-4 bg-card/50 rounded-lg border border-border hover:border-primary/50 transition">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold">{item.dept}</p>
                        <p className="text-sm font-semibold text-primary">Avg GPA: {item.avg}</p>
                      </div>
                      <div className="flex gap-6 text-sm text-muted-foreground">
                        <span>{item.students} students</span>
                        <span className="text-red-600">{item.atRisk} at-risk</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Subject-wise Failure Rate */}
              <Card className="p-8 border-border">
                <h2 className="text-2xl font-bold mb-6">Subject Analysis</h2>
                <div className="space-y-4">
                  {[
                    { subject: 'Data Structures', failure: 12, trend: 'down' },
                    { subject: 'Database Management', failure: 18, trend: 'up' },
                    { subject: 'Web Technologies', failure: 15, trend: 'stable' },
                    { subject: 'Operating Systems', failure: 22, trend: 'up' },
                    { subject: 'Algorithms', failure: 14, trend: 'down' },
                  ].map((item) => (
                    <div
                      key={item.subject}
                      className="flex items-center justify-between p-4 bg-card/50 rounded-lg border border-border"
                    >
                      <div>
                        <p className="font-semibold">{item.subject}</p>
                        <p className="text-sm text-muted-foreground">Failure rate: {item.failure}%</p>
                      </div>
                      <div className={`text-xs font-semibold px-2 py-1 rounded ${
                        item.trend === 'down' ? 'bg-green-100 text-green-800' :
                        item.trend === 'up' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {item.trend === 'down' ? '↓' : item.trend === 'up' ? '↑' : '→'} {item.trend}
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
                    <AlertCircle className="w-4 h-4 mr-2" />
                    View At-Risk Students
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Placement Analytics
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </Card>

              {/* Alerts */}
              <Card className="p-8 border-border">
                <h2 className="text-xl font-bold mb-6">Critical Alerts</h2>
                <div className="space-y-3">
                  <div className="p-4 rounded-lg bg-red-100/30 border border-red-300/50">
                    <p className="text-sm font-semibold text-red-800 mb-1">High Failure Rate</p>
                    <p className="text-xs text-red-700">Operating Systems has 22% failure rate this semester</p>
                  </div>
                  <div className="p-4 rounded-lg bg-orange-100/30 border border-orange-300/50">
                    <p className="text-sm font-semibold text-orange-800 mb-1">Grade Distribution</p>
                    <p className="text-xs text-orange-700">CS dept trending above 3.65 - monitor closely</p>
                  </div>
                  <div className="p-4 rounded-lg bg-yellow-100/30 border border-yellow-300/50">
                    <p className="text-sm font-semibold text-yellow-800 mb-1">Placement Risk</p>
                    <p className="text-xs text-yellow-700">98 students below 60% career readiness score</p>
                  </div>
                </div>
              </Card>

              {/* Placement Status */}
              <Card className="p-8 border-border">
                <h2 className="text-xl font-bold mb-6">Placement Status</h2>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-semibold">Ready</p>
                      <p className="text-sm font-semibold text-green-600">1,923</p>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-green-500" style={{ width: '67.6%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-semibold">In Progress</p>
                      <p className="text-sm font-semibold text-yellow-600">582</p>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-yellow-500" style={{ width: '20.4%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-semibold">Not Ready</p>
                      <p className="text-sm font-semibold text-red-600">342</p>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-red-500" style={{ width: '12%' }} />
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
