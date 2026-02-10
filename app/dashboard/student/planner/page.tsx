'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Menu, X, ChevronLeft, Plus, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import { useState } from 'react'

export default function PlannerPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [showAddTask, setShowAddTask] = useState(false)
  const [newTask, setNewTask] = useState({ title: '', subject: '', deadline: '', priority: 'medium' })

  const tasks = [
    {
      id: 1,
      title: 'Study Arrays and Linked Lists',
      subject: 'Data Structures',
      deadline: '2024-02-15',
      priority: 'high',
      completed: false,
      estimatedHours: 3,
    },
    {
      id: 2,
      title: 'Complete Calculus Problem Set',
      subject: 'Mathematics',
      deadline: '2024-02-20',
      priority: 'high',
      completed: false,
      estimatedHours: 2.5,
    },
    {
      id: 3,
      title: 'Write Physics Lab Report',
      subject: 'Physics',
      deadline: '2024-02-18',
      priority: 'medium',
      completed: false,
      estimatedHours: 2,
    },
    {
      id: 4,
      title: 'Read Chapter 5-7',
      subject: 'Literature',
      deadline: '2024-02-16',
      priority: 'low',
      completed: true,
      estimatedHours: 1.5,
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-50 text-red-700'
      case 'medium':
        return 'bg-yellow-50 text-yellow-700'
      case 'low':
        return 'bg-green-50 text-green-700'
      default:
        return 'bg-gray-50 text-gray-700'
    }
  }

  const getPriorityBorder = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-red-200'
      case 'medium':
        return 'border-yellow-200'
      case 'low':
        return 'border-green-200'
      default:
        return 'border-gray-200'
    }
  }

  const getDaysUntil = (deadline: string) => {
    const today = new Date()
    const deadlineDate = new Date(deadline)
    const diffTime = deadlineDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-sidebar-background text-sidebar-foreground transition-all duration-300 border-r border-sidebar-border flex flex-col`}
      >
        <div className="p-4 border-b border-sidebar-border flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center text-sidebar-primary-foreground font-bold">
              GD
            </div>
            {sidebarOpen && <span className="font-bold">GROW-DEX</span>}
          </Link>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-sidebar-foreground">
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <Link href="/dashboard/student" className="flex items-center gap-3 p-3 rounded-lg hover:bg-sidebar-accent/50 transition">
            <ChevronLeft className="w-5 h-5" />
            {sidebarOpen && <span className="text-sm">Back to Dashboard</span>}
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Smart Study Planner</h1>
            <p className="text-muted-foreground">Organize your tasks and manage your study schedule efficiently</p>
          </div>
          <Button onClick={() => setShowAddTask(true)} className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Add Task
          </Button>
        </div>

        {/* Add Task Form */}
        {showAddTask && (
          <Card className="p-6 mb-8 border-border">
            <h3 className="text-lg font-semibold mb-4">Add New Task</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-2">Task Title</label>
                <input
                  type="text"
                  placeholder="e.g., Study Chapter 5"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Subject</label>
                <input
                  type="text"
                  placeholder="e.g., Mathematics"
                  value={newTask.subject}
                  onChange={(e) => setNewTask({ ...newTask, subject: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Deadline</label>
                <input
                  type="date"
                  value={newTask.deadline}
                  onChange={(e) => setNewTask({ ...newTask, deadline: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Priority</label>
                <select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3">
              <Button className="bg-primary hover:bg-primary/90">Create Task</Button>
              <Button variant="outline" onClick={() => setShowAddTask(false)}>
                Cancel
              </Button>
            </div>
          </Card>
        )}

        {/* Tasks Grid */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Your Tasks</h2>

          {/* Active Tasks */}
          <div className="space-y-3">
            {tasks.filter((t) => !t.completed).map((task) => (
              <Card key={task.id} className={`p-6 border-2 border-l-4 ${getPriorityBorder(task.priority)}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">{task.title}</h3>
                      <span className={`text-xs font-semibold px-2 py-1 rounded ${getPriorityColor(task.priority)}`}>
                        {task.priority.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{task.subject}</p>
                    <div className="flex items-center gap-6 flex-wrap">
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span>{task.estimatedHours}h estimated</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <AlertCircle className="w-4 h-4 text-primary" />
                        <span>{getDaysUntil(task.deadline)} days remaining</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Start
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Completed Tasks */}
          {tasks.filter((t) => t.completed).length > 0 && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-3 text-muted-foreground">Completed</h3>
              <div className="space-y-2">
                {tasks.filter((t) => t.completed).map((task) => (
                  <Card key={task.id} className="p-4 border-border bg-card/50 opacity-75">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <div className="flex-1">
                        <p className="text-sm line-through text-muted-foreground">{task.title}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{task.subject}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
