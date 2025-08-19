"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Play,
  Search,
  Zap,
  Plus,
  Upload,
  Calendar,
  TrendingUp,
  Target,
  Users,
  Star,
  Clock,
  CheckCircle, // Add this missing import
  AlertCircle,
  BarChart3,
  FileText,
  Settings,
  History,
  Mail,
  ArrowRight,
  Briefcase,
  Award,
  Brain,
  Trash2,
} from "lucide-react"

export default function Page() {
  const [hydrated, setHydrated] = useState(false)
  const [showLanding, setShowLanding] = useState(true)
  const [activeTab, setActiveTab] = useState("overview")
  const [isCreateFlowOpen, setIsCreateFlowOpen] = useState(false);

  useEffect(() => {
    setHydrated(true)
  }, [])

  if (!hydrated) {
    return null
  }

  if (showLanding) {
    return <LandingPage onGetStarted={() => setShowLanding(false)} />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar and main container */}
      <div className="flex min-h-screen bg-gray-50">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200">
          <div className="p-6">
            <h1 className="text-xl font-bold text-gray-900">InterviewPrep</h1>
          </div>
          <nav className="mt-6">
            <div className="px-3">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Navigation
              </p>
              <div className="space-y-1">
                <Button variant="ghost" className="w-full justify-start bg-gray-100">
                  <BarChart3 className="mr-3 h-4 w-4" />
                  Dashboard
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <Play className="mr-3 h-4 w-4" />
                  Practice
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <History className="mr-3 h-4 w-4" />
                  History
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <Settings className="mr-3 h-4 w-4" />
                  Settings
                </Button>
              </div>
            </div>
          </nav>
        </div>
  
        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-8">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome! 👋</h1>
              <p className="text-gray-600">Ready to optimize your career journey?</p>
  
              {/* Action Buttons */}
              <div className="flex gap-3 mt-4">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Play className="mr-2 h-4 w-4" />
                  Quick Start
                </Button>
                <Button variant="outline">
                  <Search className="mr-2 h-4 w-4" />
                  Find Jobs
                </Button>
                <Button variant="outline">
                  <Zap className="mr-2 h-4 w-4" />
                  Optimize Resume
                </Button>
                <Button className="bg-black text-white hover:bg-gray-800" onClick={() => setIsCreateFlowOpen(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Flow
                </Button>
              </div>
  
              {/* AI Recommendation */}
              <div className="mt-4 p-4 bg-accent border border-border rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-accent-foreground mt-0.5" />
                  <div>
                    <p className="font-medium text-accent-foreground">AI Recommendation:</p>
                    <p className="text-accent-foreground text-sm">
                      You have 1 paused interview. Consider completing it to maintain momentum and track progress.
                    </p>
                  </div>
                </div>
              </div>
            </div>
  
            {/* Stats Cards */}
            <div className="grid grid-cols-5 gap-6 mb-8">
              {/* Each Card component here */}
              {/* ... (keep your cards as they are) */}
            </div>
  
            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="practice">Practice</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>
  
              <TabsContent value="overview" className="mt-6">
                <OverviewTab />
              </TabsContent>
  
              <TabsContent value="practice" className="mt-6">
                <PracticeTab />
              </TabsContent>
  
              <TabsContent value="analytics" className="mt-6">
                <AnalyticsTab />
              </TabsContent>
  
              <TabsContent value="settings" className="mt-6">
                <Settings />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
  
      {/* Dialog */}
      <CreateFlowDialog open={isCreateFlowOpen} onOpenChange={setIsCreateFlowOpen} />
    </div>
  )

function AnalyticsTab() {
  return (
    <div>
      <h2>Analytics</h2>
      <p>Coming Soon!</p>
    </div>
  );
}

function PracticeTab() {
  return (
    <div>
      <h2>Practice</h2>
      <p>Coming Soon!</p>
    </div>
  );
}

function LandingPage({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8"> {/* was bg-gradient-to-br from-blue-50 to-indigo-100 */}
      <div className="max-w-2xl mx-auto text-center">
        {/* Logo */}
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-8"> {/* was bg-black */}
          <Brain className="h-8 w-8 text-primary-foreground" /> {/* was text-white */}
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-foreground mb-4">Welcome to InterviewPrep</h1> {/* was text-gray-900 */}
        <p className="text-xl text-muted-foreground mb-12">AI-powered interview preparation and career optimization platform</p> {/* was text-gray-600 */}

        {/* Features */}
        <div className="grid grid-cols-3 gap-8 mb-12">
          <div className="text-center">
            <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center mx-auto mb-4"> {/* was bg-gray-100 */}
              <Brain className="h-6 w-6 text-muted-foreground" /> {/* was text-gray-600 */}
            </div>
            <h3 className="font-semibold text-foreground mb-2">AI Analysis</h3> {/* was text-gray-900 */}
            <p className="text-muted-foreground text-sm">Smart resume and skill analysis</p> {/* was text-gray-600 */}
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center mx-auto mb-4">
              <Target className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Job Matching</h3>
            <p className="text-muted-foreground text-sm">Find perfect role matches</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Progress Tracking</h3>
            <p className="text-muted-foreground text-sm">Monitor your improvement</p>
          </div>
        </div>

        {/* Get Started Form */}
        <Card className="max-w-md mx-auto bg-card border-border"> {/* Added bg-card and border-border */}
          <CardHeader>
            <CardTitle className="text-card-foreground">Get Started</CardTitle> {/* Added text-card-foreground */}
            <CardDescription className="text-muted-foreground">Enter your email to access your personalized dashboard</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="email" className="text-card-foreground">Email Address</Label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /> {/* was text-gray-400 */}
                <Input id="email" type="email" placeholder="alex@company.com" className="pl-10 bg-input border-border text-foreground" />
              </div>
            </div>
            <Button onClick={onGetStarted} className="w-full bg-primary text-primary-foreground hover:bg-primary/90"> {/* was bg-black text-white hover:bg-gray-800 */}
              Continue to Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        <div className="mt-6 flex items-center justify-center text-sm text-muted-foreground"> {/* was text-gray-500 */}
          <CheckCircle className="h-4 w-4 mr-2" />
          Your data is secure and never shared with third parties
        </div>

        {/* Demo Mode */}
        <Card className="max-w-md mx-auto mt-6 bg-muted border-border"> {/* was bg-gray-50 */}
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" /> {/* was text-gray-600 */}
              <div>
                <p className="font-medium text-foreground">Demo Mode:</p> {/* was text-gray-900 */}
                <p className="text-muted-foreground text-sm"> {/* was text-gray-600 */}
                  This is a demonstration. You can use any email address to explore the platform.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function OverviewTab() {
  return (
    <div className="grid grid-cols-2 gap-6">
      {/* Weekly Practice */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Weekly Practice</CardTitle>
          <CardDescription>Interview preparation progress</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-center text-sm text-gray-600">Practice activity visualization</p>
          </div>
          <div className="grid grid-cols-7 gap-1 text-xs text-center">
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
            <div>Sat</div>
            <div>Sun</div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Interviews */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Recent Interviews</CardTitle>
              <CardDescription>Your latest practice sessions</CardDescription>
            </div>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium">Senior Frontend Developer</p>
              <p className="text-sm text-gray-600">TechCorp</p>
              <p className="text-xs text-gray-500">2024-01-15</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-green-600">85%</p>
              <p className="text-xs text-gray-500">Completed</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium">Full Stack Engineer</p>
              <p className="text-sm text-gray-600">StartupXYZ</p>
              <p className="text-xs text-gray-500">2024-01-12</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-green-600">78%</p>
              <p className="text-xs text-gray-500">Completed</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium">Software Engineer</p>
              <p className="text-sm text-gray-600">BigTech Inc</p>
              <p className="text-xs text-gray-500">2024-01-10</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-green-600">92%</p>
              <p className="text-xs text-gray-500">Completed</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ResumeAnalysisTab() {
  return (
    <div className="grid grid-cols-2 gap-6">
      {/* Resume Upload */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            <CardTitle>Resume Analysis</CardTitle>
          </div>
          <CardDescription>Upload your resume for AI-powered analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-2">Drag and drop your resume or click to upload</p>
            <Button variant="outline">Choose File</Button>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold">87%</p>
              <p className="text-sm text-gray-600">ATS Score</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold">12</p>
              <p className="text-sm text-gray-600">Keywords</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Skills Gap Analysis */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            <CardTitle>Skills Gap Analysis</CardTitle>
          </div>
          <CardDescription>Compare your skills with job requirements</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <SkillBar skill="React" category="Frontend" level={85} required={90} />
          <SkillBar skill="Node.js" category="Backend" level={75} required={80} />
          <SkillBar skill="TypeScript" category="Language" level={70} required={85} />
          <SkillBar skill="System Design" category="Architecture" level={60} required={80} />
          <SkillBar skill="Python" category="Language" level={45} required={70} />
          <SkillBar skill="AWS" category="Cloud" level={40} required={60} />
        </CardContent>
      </Card>
    </div>
  )
}

function SkillsTab() {
  return (
    <div className="grid grid-cols-2 gap-6">
      {/* Skills Gap Analysis */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            <CardTitle>Skills Gap Analysis</CardTitle>
          </div>
          <CardDescription>Compare your skills with job requirements</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <SkillBar skill="React" category="Frontend" level={85} required={90} />
          <SkillBar skill="Node.js" category="Backend" level={75} required={80} />
          <SkillBar skill="TypeScript" category="Language" level={70} required={85} />
          <SkillBar skill="System Design" category="Architecture" level={60} required={80} />
          <SkillBar skill="Python" category="Language" level={45} required={70} />
          <SkillBar skill="AWS" category="Cloud" level={40} required={60} />
        </CardContent>
      </Card>

      {/* Skill Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>Skill Recommendations</CardTitle>
          <CardDescription>Improve your marketability</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 border border-orange-200 bg-orange-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-4 w-4 text-orange-600" />
              <p className="font-medium text-orange-900">High Priority:</p>
            </div>
            <p className="text-orange-800 text-sm">
              Learn Docker & Kubernetes to increase backend opportunities by 40%.
            </p>
          </div>

          <div className="p-4 border border-blue-200 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Star className="h-4 w-4 text-blue-600" />
              <p className="font-medium text-blue-900">Quick Wins:</p>
            </div>
            <p className="text-blue-800 text-sm">Improve TypeScript skills - only 15% gap to close for senior roles.</p>
          </div>

          <div className="p-4 border border-green-200 bg-green-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="h-4 w-4 text-green-600" />
              <p className="font-medium text-green-900">Future Ready:</p>
            </div>
            <p className="text-green-800 text-sm">Consider learning AI/ML fundamentals for emerging opportunities.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function JobMatchingTab() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Target className="h-5 w-5" />
          <CardTitle>Job Matches</CardTitle>
        </div>
        <CardDescription>Positions that match your profile</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Senior Frontend Developer */}
        <div className="p-4 border border-gray-200 rounded-lg">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-semibold text-lg">Senior Frontend Developer</h3>
              <p className="text-sm text-gray-600">TechCorp</p>
              <p className="text-sm text-gray-500">San Francisco, CA • $120k - $150k</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 mb-1">
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <span className="font-bold text-lg">92%</span>
              </div>
              <Badge className="bg-black text-white">Great Match</Badge>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Required Skills:</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-sm border-green-200 text-green-700">
                  <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                  React
                </Badge>
                <Badge variant="outline" className="text-sm border-green-200 text-green-700">
                  <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                  TypeScript
                </Badge>
                <Badge variant="outline" className="text-sm border-green-200 text-green-700">
                  <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                  Node.js
                </Badge>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Missing Skills:</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="destructive" className="text-sm">
                  GraphQL
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Full Stack Engineer */}
        <div className="p-4 border border-gray-200 rounded-lg">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-semibold text-lg">Full Stack Engineer</h3>
              <p className="text-sm text-gray-600">InnovateLabs</p>
              <p className="text-sm text-gray-500">Remote • $100k - $130k</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 mb-1">
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <span className="font-bold text-lg">78%</span>
              </div>
              <Badge variant="secondary">Good Match</Badge>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Required Skills:</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-sm border-green-200 text-green-700">
                  <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                  React
                </Badge>
                <Badge variant="outline" className="text-sm border-green-200 text-green-700">
                  <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                  Python
                </Badge>
                <Badge variant="outline" className="text-sm border-green-200 text-green-700">
                  <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                  AWS
                </Badge>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Missing Skills:</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="destructive" className="text-sm">
                  Docker
                </Badge>
                <Badge variant="destructive" className="text-sm">
                  Kubernetes
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Software Engineer */}
        <div className="p-4 border border-gray-200 rounded-lg">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-semibold text-lg">Software Engineer</h3>
              <p className="text-sm text-gray-600">DataFlow</p>
              <p className="text-sm text-gray-500">New York, NY • $110k - $140k</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 mb-1">
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <span className="font-bold text-lg">65%</span>
              </div>
              <Badge variant="secondary">Good Match</Badge>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Required Skills:</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-sm border-green-200 text-green-700">
                  <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                  React
                </Badge>
                <Badge variant="outline" className="text-sm border-green-200 text-green-700">
                  <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                  Node.js
                </Badge>
                <Badge variant="outline" className="text-sm border-green-200 text-green-700">
                  <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                  MongoDB
                </Badge>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Missing Skills:</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="destructive" className="text-sm">
                  Redis
                </Badge>
                <Badge variant="destructive" className="text-sm">
                  Microservices
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function InterviewFlowsTab() {
  return (
    <div className="grid grid-cols-2 gap-6">
      {/* Interview Flows */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                <CardTitle>Interview Flows</CardTitle>
              </div>
              <CardDescription>Manage your interview templates and start practice sessions</CardDescription>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-black text-white hover:bg-gray-800">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Flow
                </Button>
              </DialogTrigger>
              <CreateFlowDialog />
            </Dialog>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Frontend Developer Assessment */}
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold">Frontend Developer Assessment</h3>
                  <Badge variant="outline" className="text-xs">
                    Template
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  Comprehensive frontend interview covering React, TypeScript, and system design
                </p>
                <div className="flex flex-wrap gap-1 mb-3">
                  <Badge variant="secondary" className="text-xs">
                    React
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    TypeScript
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    CSS
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Performance
                  </Badge>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                60min
              </div>
              <div className="flex items-center gap-1">
                <FileText className="h-3 w-3" />
                15 questions
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                78% avg
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                12 users
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex gap-1">
                <Badge className="text-xs bg-red-600">Senior</Badge>
                <Badge variant="outline" className="text-xs">
                  Frontend
                </Badge>
              </div>
              <Button size="sm" className="bg-black text-white hover:bg-gray-800">
                <Play className="mr-1 h-3 w-3" />
                Start Interview
              </Button>
            </div>
          </div>

          {/* Full Stack Engineering */}
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold">Full Stack Engineering</h3>
                  <Badge variant="outline" className="text-xs">
                    Template
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  End-to-end development assessment with backend and frontend components
                </p>
                <div className="flex flex-wrap gap-1 mb-3">
                  <Badge variant="secondary" className="text-xs">
                    Node.js
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    React
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Databases
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    APIs
                  </Badge>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                45min
              </div>
              <div className="flex items-center gap-1">
                <FileText className="h-3 w-3" />
                12 questions
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                82% avg
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-3 w-3" />8 users
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex gap-1">
                <Badge variant="secondary" className="text-xs">
                  Mid
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Full Stack
                </Badge>
              </div>
              <Button size="sm" className="bg-black text-white hover:bg-gray-800">
                <Play className="mr-1 h-3 w-3" />
                Start Interview
              </Button>
            </div>
          </div>

          {/* Custom: TechCorp Prep */}
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold">Custom: TechCorp Prep</h3>
                  <Badge variant="outline" className="text-xs">
                    Custom
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">Tailored interview flow for TechCorp senior positions</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  <Badge variant="secondary" className="text-xs">
                    React
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    GraphQL
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Microservices
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Leadership
                  </Badge>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                30min
              </div>
              <div className="flex items-center gap-1">
                <FileText className="h-3 w-3" />
                10 questions
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                85% avg
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-3 w-3" />5 users
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex gap-1">
                <Badge variant="secondary" className="text-xs">
                  Custom
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Custom
                </Badge>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <FileText className="mr-1 h-3 w-3" />
                </Button>
                <Button variant="outline" size="sm">
                  <Settings className="mr-1 h-3 w-3" />
                </Button>
                <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 bg-transparent">
                  <Trash2 className="mr-1 h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Active Interviews */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Play className="h-5 w-5" />
            <CardTitle>Active Interviews</CardTitle>
          </div>
          <CardDescription>Resume or review your ongoing interview sessions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="font-medium">Frontend Developer Assessment</p>
                <p className="text-sm text-gray-600">Started 1/18/2024, 5:30:00 AM</p>
              </div>
              <Badge variant="secondary">paused</Badge>
            </div>

            <div className="mb-3">
              <div className="flex items-center justify-between text-sm mb-1">
                <span>Progress</span>
                <span>7/15 questions</span>
              </div>
              <Progress value={47} className="h-2" />
            </div>

            <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
              <span>Time remaining: 28:00</span>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                View Details
              </Button>
              <Button size="sm" className="bg-black text-white hover:bg-gray-800">
                Resume
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function SkillBar({
  skill,
  category,
  level,
  required,
}: { skill: string; category: string; level: number; required: number }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div>
          <span className="font-medium">{skill}</span>
          <Badge variant="secondary" className="ml-2 text-xs">
            {category}
          </Badge>
        </div>
        <span className="text-sm text-gray-600">{level}%</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500 w-16">Your Level</span>
        <div className="flex-1 relative">
          <Progress value={level} className="h-2" />
          <div className="absolute top-0 h-2 w-0.5 bg-red-400" style={{ left: `${required}%` }} />
        </div>
        <span className="text-xs text-gray-500 w-20">Required: {required}%</span>
      </div>
    </div>
  )
}

function JobMatchCard({
  title,
  company,
  location,
  salary,
  match,
  matchType,
  requiredSkills,
  missingSkills,
}: {
  title: string
  company: string
  location: string
  salary: string
  match: number
  matchType: string
  requiredSkills: string[]
  missingSkills: string[]
}) {
  return (
    <div className="p-4 border border-gray-200 rounded-lg">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-gray-600">{company}</p>
          <p className="text-sm text-gray-500">
            {location} • {salary}
          </p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 text-yellow-500" />
            <span className="font-bold">{match}%</span>
          </div>
          <Badge variant={match >= 90 ? "default" : "secondary"} className="text-xs">
            {matchType}
          </Badge>
        </div>
      </div>

      <div className="space-y-2">
        <div>
          <p className="text-xs font-medium text-gray-700 mb-1">Required Skills:</p>
          <div className="flex flex-wrap gap-1">
            {requiredSkills.map((skill) => (
              <Badge key={skill} variant="outline" className="text-xs">
                <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        {missingSkills.length > 0 && (
          <div>
            <p className="text-xs font-medium text-gray-700 mb-1">Missing Skills:</p>
            <div className="flex flex-wrap gap-1">
              {missingSkills.map((skill) => (
                <Badge key={skill} variant="destructive" className="text-xs">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function InterviewFlowCard({
  title,
  description,
  duration,
  questions,
  avgScore,
  users,
  tags,
  difficulty,
  category,
}: {
  title: string
  description: string
  duration: string
  questions: number
  avgScore: string
  users: number
  tags: string[]
  difficulty: string
  category: string
}) {
  return (
    <div className="p-4 border border-gray-200 rounded-lg">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold">{title}</h3>
            <Badge variant="outline" className="text-xs">
              Template
            </Badge>
          </div>
          <p className="text-sm text-gray-600 mb-2">{description}</p>
          <div className="flex flex-wrap gap-1 mb-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
        <div className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {duration}
        </div>
        <div className="flex items-center gap-1">
          <FileText className="h-3 w-3" />
          {questions} questions
        </div>
        <div className="flex items-center gap-1">
          <TrendingUp className="h-3 w-3" />
          {avgScore} avg
        </div>
        <div className="flex items-center gap-1">
          <Users className="h-3 w-3" />
          {users} users
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          <Badge
            variant={difficulty === "Senior" ? "default" : difficulty === "Custom" ? "secondary" : "outline"}
            className="text-xs"
          >
            {difficulty}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {category}
          </Badge>
        </div>
        <Button size="sm" className="bg-black text-white hover:bg-gray-800">
          <Play className="mr-1 h-3 w-3" />
          Start Interview
        </Button>
      </div>
    </div>
  )
}

function CreateFlowDialog({ open, onOpenChange }: { open?: boolean; onOpenChange?: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create Interview Flow</DialogTitle>
          <DialogDescription>
            Design a custom interview template that can be reused for practice sessions.
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          {/* All your form fields go here */}
          <div className="space-y-2">
            <Label htmlFor="flow-name">Flow Name</Label>
            <Input id="flow-name" placeholder="e.g., Senior Frontend Assessment" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" placeholder="Describe the interview focus and goals..." rows={3} />
          </div>
          {/* ... other form fields ... */}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange?.(false)}>
            Cancel
          </Button>
          <Button className="bg-black text-white hover:bg-gray-800">
            Create Flow
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
}