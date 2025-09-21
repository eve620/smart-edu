"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, LogOut, Plus, Search, Eye, Trash2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function TeacherAssignmentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCourse, setSelectedCourse] = useState("")
  const [assignmentType, setAssignmentType] = useState("choice")
  const [assignmentData, setAssignmentData] = useState({
    title: "",
    description: "",
    deadline: "",
    options: ["", "", "", ""],
    correctOption: 0,
    question: "",
  })

  const handleAssignmentChange = (field, value) => {
    setAssignmentData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleOptionChange = (index, value) => {
    const newOptions = [...assignmentData.options]
    newOptions[index] = value
    handleAssignmentChange("options", newOptions)
  }

  const handleSubmitAssignment = () => {
    if (!selectedCourse || !assignmentData.title || !assignmentData.deadline) {
      alert("请填写必要的作业信息")
      return
    }

    if (
      assignmentType === "choice" &&
      (!assignmentData.options.some((opt) => opt.trim() !== "") || assignmentData.correctOption === undefined)
    ) {
      alert("请添加选项并选择正确答案")
      return
    }

    if (assignmentType === "essay" && !assignmentData.question) {
      alert("请添加问答题问题")
      return
    }

    // 在实际应用中，您会将作业数据发送到服务器
    console.log("提交作业:", {
      course: selectedCourse,
      type: assignmentType,
      ...assignmentData,
    })
    alert("作业发布成功!")

    // 重置表单
    setAssignmentData({
      title: "",
      description: "",
      deadline: "",
      options: ["", "", "", ""],
      correctOption: 0,
      question: "",
    })
  }

  // 模拟课程数据
  const courses = [
    { id: "C001", name: "数学 101" },
    { id: "C002", name: "数学 202" },
    { id: "C003", name: "高等数学 301" },
    { id: "C004", name: "线性代数" },
    { id: "C005", name: "概率论" },
  ]

  // 模拟作业数据
  const assignments = [
    {
      id: "A001",
      title: "第一章习题",
      course: "数学 101",
      type: "选择题",
      deadline: "2024-03-20 23:59",
      submitted: 28,
      total: 32,
    },
    {
      id: "A002",
      title: "第二章测验",
      course: "数学 202",
      type: "选择题",
      deadline: "2024-03-15 23:59",
      submitted: 30,
      total: 32,
    },
    {
      id: "A003",
      title: "函数应用",
      course: "高等数学 301",
      type: "问答题",
      deadline: "2024-03-10 23:59",
      submitted: 29,
      total: 32,
    },
    {
      id: "A004",
      title: "微积分基础",
      course: "高等数学 301",
      type: "问答题",
      deadline: "2024-03-05 23:59",
      submitted: 31,
      total: 32,
    },
    {
      id: "A005",
      title: "期中测验",
      course: "线性代数",
      type: "混合",
      deadline: "2024-02-28 23:59",
      submitted: 32,
      total: 32,
    },
    {
      id: "A006",
      title: "概率问题集",
      course: "概率论",
      type: "选择题",
      deadline: "2024-03-25 23:59",
      submitted: 15,
      total: 22,
    },
    {
      id: "A007",
      title: "统计分析",
      course: "概率论",
      type: "问答题",
      deadline: "2024-03-18 23:59",
      submitted: 18,
      total: 22,
    },
  ]

  const filteredAssignments = assignments.filter((assignment) => {
    const matchesSearch = assignment.title.includes(searchTerm) || assignment.id.includes(searchTerm)
    const matchesCourse = !selectedCourse || assignment.course === selectedCourse
    return matchesSearch && matchesCourse
  })

  // 模拟学生提交数据
  const submissions = [
    { id: "SUB001", student: "学生1", studentId: "S001", score: 95, status: "已批改", submittedAt: "2024-03-18 14:30" },
    { id: "SUB002", student: "学生2", studentId: "S002", score: 85, status: "已批改", submittedAt: "2024-03-18 15:45" },
    { id: "SUB003", student: "学生3", studentId: "S003", score: 78, status: "已批改", submittedAt: "2024-03-18 16:20" },
    { id: "SUB004", student: "学生4", studentId: "S004", score: 92, status: "已批改", submittedAt: "2024-03-18 17:10" },
    {
      id: "SUB005",
      student: "学生5",
      studentId: "S005",
      score: null,
      status: "未批改",
      submittedAt: "2024-03-19 09:15",
    },
    {
      id: "SUB006",
      student: "学生6",
      studentId: "S006",
      score: null,
      status: "未批改",
      submittedAt: "2024-03-19 10:30",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 bg-background border-b">
        <div className="flex h-16 items-center px-4 md:px-6">
          <Link href="/teacher/dashboard" className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6" />
            <span className="font-bold">教师</span>
          </Link>
          <nav className="ml-auto flex gap-4 sm:gap-6">
            <Link href="/teacher/dashboard" className="text-sm font-medium hover:underline underline-offset-4">
              仪表盘
            </Link>
            <Link href="/teacher/courses" className="text-sm font-medium hover:underline underline-offset-4">
              我的课程
            </Link>
            <Link href="/teacher/assignments" className="text-sm font-medium hover:underline underline-offset-4">
              作业管理
            </Link>
            <Link href="/teacher/analytics" className="text-sm font-medium hover:underline underline-offset-4">
              分析
            </Link>
            <Link href="/login" className="text-sm font-medium hover:underline underline-offset-4">
              <LogOut className="h-4 w-4 inline mr-1" />
              退出
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">作业管理</h1>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            发布新作业
          </Button>
        </div>

        <Tabs defaultValue="all">
          <TabsList className="mb-6">
            <TabsTrigger value="all">所有作业</TabsTrigger>
            <TabsTrigger value="create">创建作业</TabsTrigger>
            <TabsTrigger value="submissions">学生提交</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <Card>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-center gap-2 w-full md:w-1/2">
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="搜索作业..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full"
                    />
                  </div>
                  <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                    <SelectTrigger className="w-full md:w-[180px]">
                      <SelectValue placeholder="筛选课程" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">所有课程</SelectItem>
                      {courses.map((course) => (
                        <SelectItem key={course.id} value={course.name}>
                          {course.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <div className="p-4">
                    <div className="grid grid-cols-6 font-medium">
                      <div>ID</div>
                      <div>标题</div>
                      <div>课程</div>
                      <div>类型</div>
                      <div>截止日期</div>
                      <div>提交情况</div>
                    </div>
                  </div>
                  <div className="divide-y">
                    {filteredAssignments.map((assignment, i) => (
                      <div key={i} className="p-4 grid grid-cols-6">
                        <div>{assignment.id}</div>
                        <div>{assignment.title}</div>
                        <div>{assignment.course}</div>
                        <div>{assignment.type}</div>
                        <div>{assignment.deadline}</div>
                        <div>
                          {assignment.submitted}/{assignment.total}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="create">
            <Card>
              <CardHeader>
                <CardTitle>创建新作业</CardTitle>
                <CardDescription>填写以下信息创建新的课堂作业。</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="assignment-course">选择课程</Label>
                  <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                    <SelectTrigger>
                      <SelectValue placeholder="选择课程" />
                    </SelectTrigger>
                    <SelectContent>
                      {courses.map((course) => (
                        <SelectItem key={course.id} value={course.name}>
                          {course.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="assignment-title">作业标题</Label>
                  <Input
                    id="assignment-title"
                    placeholder="输入作业标题"
                    value={assignmentData.title}
                    onChange={(e) => handleAssignmentChange("title", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="assignment-description">作业描述</Label>
                  <Textarea
                    id="assignment-description"
                    placeholder="输入作业描述"
                    value={assignmentData.description}
                    onChange={(e) => handleAssignmentChange("description", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="assignment-deadline">截止日期</Label>
                  <Input
                    id="assignment-deadline"
                    type="datetime-local"
                    value={assignmentData.deadline}
                    onChange={(e) => handleAssignmentChange("deadline", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>作业类型</Label>
                  <RadioGroup value={assignmentType} onValueChange={setAssignmentType} className="flex space-x-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="choice" id="choice" />
                      <Label htmlFor="choice">选择题</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="essay" id="essay" />
                      <Label htmlFor="essay">问答题</Label>
                    </div>
                  </RadioGroup>
                </div>

                {assignmentType === "choice" ? (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>选项</Label>
                      {assignmentData.options.map((option, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Input
                            placeholder={`选项 ${index + 1}`}
                            value={option}
                            onChange={(e) => handleOptionChange(index, e.target.value)}
                          />
                          <RadioGroup
                            value={assignmentData.correctOption.toString()}
                            onValueChange={(value) => handleAssignmentChange("correctOption", Number.parseInt(value))}
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                              <Label htmlFor={`option-${index}`}>正确答案</Label>
                            </div>
                          </RadioGroup>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Label htmlFor="essay-question">问题</Label>
                    <Textarea
                      id="essay-question"
                      placeholder="输入问答题问题"
                      value={assignmentData.question}
                      onChange={(e) => handleAssignmentChange("question", e.target.value)}
                    />
                  </div>
                )}

                <Button onClick={handleSubmitAssignment}>发布作业</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="submissions">
            <Card>
              <CardHeader>
                <CardTitle>学生提交</CardTitle>
                <CardDescription>查看和批改学生提交的作业。</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col md:flex-row gap-4 mb-4">
                  <Select>
                    <SelectTrigger className="w-full md:w-[200px]">
                      <SelectValue placeholder="选择作业" />
                    </SelectTrigger>
                    <SelectContent>
                      {assignments.map((assignment) => (
                        <SelectItem key={assignment.id} value={assignment.id}>
                          {assignment.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select>
                    <SelectTrigger className="w-full md:w-[200px]">
                      <SelectValue placeholder="批改状态" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">所有状态</SelectItem>
                      <SelectItem value="graded">已批改</SelectItem>
                      <SelectItem value="ungraded">未批改</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="rounded-md border">
                  <div className="p-4">
                    <div className="grid grid-cols-6 font-medium">
                      <div>学生</div>
                      <div>学号</div>
                      <div>提交时间</div>
                      <div>状态</div>
                      <div>分数</div>
                      <div>操作</div>
                    </div>
                  </div>
                  <div className="divide-y">
                    {submissions.map((submission, i) => (
                      <div key={i} className="p-4 grid grid-cols-6">
                        <div>{submission.student}</div>
                        <div>{submission.studentId}</div>
                        <div>{submission.submittedAt}</div>
                        <div>
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              submission.status === "已批改"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {submission.status}
                          </span>
                        </div>
                        <div>{submission.score !== null ? submission.score : "-"}</div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm" className="text-red-500">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>确认删除</DialogTitle>
                                <DialogDescription>
                                  您确定要删除 {submission.student} 的提交吗？此操作无法撤销。
                                </DialogDescription>
                              </DialogHeader>
                              <DialogFooter>
                                <Button variant="outline">取消</Button>
                                <Button variant="destructive">删除</Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

