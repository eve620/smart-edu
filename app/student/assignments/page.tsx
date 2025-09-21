"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, LogOut, Search, Eye } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function StudentAssignmentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCourse, setSelectedCourse] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("")
  const [selectedAssignment, setSelectedAssignment] = useState("")
  const [selectedOption, setSelectedOption] = useState("")
  const [essayAnswer, setEssayAnswer] = useState("")

  // 模拟课程数据
  const courses = [
    { id: "C001", name: "数学 101" },
    { id: "C002", name: "物理 202" },
    { id: "C003", name: "计算机科学 301" },
  ]

  // 模拟作业数据
  const assignments = [
    {
      id: "A001",
      title: "第一章习题",
      course: "数学 101",
      type: "选择题",
      deadline: "2024-03-20 23:59",
      status: "未完成",
      question: "以下哪个是二次函数的标准形式?",
      options: ["y = ax + b", "y = ax² + bx + c", "y = a/x", "y = a^x"],
    },
    {
      id: "A002",
      title: "第二章测验",
      course: "数学 101",
      type: "选择题",
      deadline: "2024-03-15 23:59",
      status: "已完成",
      score: 85,
    },
    {
      id: "A003",
      title: "物理实验报告",
      course: "物理 202",
      type: "问答题",
      deadline: "2024-03-18 23:59",
      status: "已完成",
      score: 92,
    },
    {
      id: "A004",
      title: "编程作业",
      course: "计算机科学 301",
      type: "问答题",
      deadline: "2024-03-15 23:59",
      status: "已完成",
      score: 95,
    },
    {
      id: "A005",
      title: "微积分基础",
      course: "计算机科学 301",
      type: "问答题",
      deadline: "2024-03-22 23:59",
      status: "未完成",
      question: "请解释导数的几何意义，并举例说明。",
    },
    {
      id: "A006",
      title: "概率问题集",
      course: "数学 101",
      type: "选择题",
      deadline: "2024-03-10 23:59",
      status: "已完成",
      score: 88,
    },
  ]

  const filteredAssignments = assignments.filter((assignment) => {
    const matchesSearch = assignment.title.includes(searchTerm) || assignment.id.includes(searchTerm)
    const matchesCourse = !selectedCourse || assignment.course === selectedCourse
    const matchesStatus = !selectedStatus || assignment.status === selectedStatus
    return matchesSearch && matchesCourse && matchesStatus
  })

  const handleSubmitAnswer = () => {
    if (!selectedAssignment) {
      alert("请选择一个作业")
      return
    }

    // 获取当前选中的作业
    const assignment = assignments.find((a) => a.id === selectedAssignment)

    if (assignment.type === "选择题" && !selectedOption) {
      alert("请选择一个答案")
      return
    }

    if (assignment.type === "问答题" && !essayAnswer.trim()) {
      alert("请输入您的答案")
      return
    }

    // 在实际应用中，您会将答案发送到服务器
    console.log("提交答案:", {
      assignment: selectedAssignment,
      answer: assignment.type === "选择题" ? selectedOption : essayAnswer,
    })
    alert("答案提交成功!")

    // 重置表单
    setSelectedOption("")
    setEssayAnswer("")
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 bg-background border-b">
        <div className="flex h-16 items-center px-4 md:px-6">
          <Link href="/student/dashboard" className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6" />
            <span className="font-bold">学生</span>
          </Link>
          <nav className="ml-auto flex gap-4 sm:gap-6">
            <Link href="/student/dashboard" className="text-sm font-medium hover:underline underline-offset-4">
              仪表盘
            </Link>
            <Link href="/student/courses" className="text-sm font-medium hover:underline underline-offset-4">
              我的课程
            </Link>
            <Link href="/student/assignments" className="text-sm font-medium hover:underline underline-offset-4">
              作业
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
          <h1 className="text-2xl font-bold">作业</h1>
        </div>

        <Tabs defaultValue="all">
          <TabsList className="mb-6">
            <TabsTrigger value="all">所有作业</TabsTrigger>
            <TabsTrigger value="pending">待完成</TabsTrigger>
            <TabsTrigger value="completed">已完成</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <Card>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-center gap-2 w-full md:w-1/3">
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="搜索作业..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full"
                    />
                  </div>
                  <div className="flex flex-col md:flex-row gap-4 w-full md:w-2/3">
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
                    <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                      <SelectTrigger className="w-full md:w-[180px]">
                        <SelectValue placeholder="筛选状态" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">所有状态</SelectItem>
                        <SelectItem value="未完成">未完成</SelectItem>
                        <SelectItem value="已完成">已完成</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <div className="p-4">
                    <div className="grid grid-cols-6 font-medium">
                      <div>标题</div>
                      <div>课程</div>
                      <div>类型</div>
                      <div>截止日期</div>
                      <div>状态</div>
                      <div>操作</div>
                    </div>
                  </div>
                  <div className="divide-y">
                    {filteredAssignments.map((assignment, i) => (
                      <div key={i} className="p-4 grid grid-cols-6">
                        <div>{assignment.title}</div>
                        <div>{assignment.course}</div>
                        <div>{assignment.type}</div>
                        <div>{assignment.deadline}</div>
                        <div>
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              assignment.status === "已完成"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {assignment.status}
                          </span>
                        </div>
                        <div>
                          {assignment.status === "未完成" ? (
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  完成作业
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="sm:max-w-[525px]">
                                <DialogHeader>
                                  <DialogTitle>{assignment.title}</DialogTitle>
                                  <DialogDescription>截止日期: {assignment.deadline}</DialogDescription>
                                </DialogHeader>
                                <div className="py-4">
                                  <div className="mb-4">
                                    <h3 className="font-medium mb-2">问题:</h3>
                                    <p>{assignment.question}</p>
                                  </div>

                                  {assignment.type === "选择题" ? (
                                    <div className="space-y-2">
                                      <h3 className="font-medium">选择答案:</h3>
                                      <RadioGroup value={selectedOption} onValueChange={setSelectedOption}>
                                        {assignment.options.map((option, index) => (
                                          <div key={index} className="flex items-center space-x-2">
                                            <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                                            <Label htmlFor={`option-${index}`}>{option}</Label>
                                          </div>
                                        ))}
                                      </RadioGroup>
                                    </div>
                                  ) : (
                                    <div className="space-y-2">
                                      <h3 className="font-medium">您的答案:</h3>
                                      <Textarea
                                        placeholder="输入您的答案"
                                        value={essayAnswer}
                                        onChange={(e) => setEssayAnswer(e.target.value)}
                                        rows={5}
                                      />
                                    </div>
                                  )}
                                </div>
                                <DialogFooter>
                                  <Button onClick={handleSubmitAnswer}>提交答案</Button>
                                </DialogFooter>
                              </DialogContent>
                            </Dialog>
                          ) : (
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4 mr-2" />
                              查看
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pending">
            <Card>
              <CardHeader>
                <CardTitle>待完成作业</CardTitle>
                <CardDescription>需要在截止日期前完成的作业。</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <div className="p-4">
                    <div className="grid grid-cols-5 font-medium">
                      <div>标题</div>
                      <div>课程</div>
                      <div>类型</div>
                      <div>截止日期</div>
                      <div>操作</div>
                    </div>
                  </div>
                  <div className="divide-y">
                    {assignments
                      .filter((a) => a.status === "未完成")
                      .map((assignment, i) => (
                        <div key={i} className="p-4 grid grid-cols-5">
                          <div>{assignment.title}</div>
                          <div>{assignment.course}</div>
                          <div>{assignment.type}</div>
                          <div>{assignment.deadline}</div>
                          <div>
                            <Button variant="ghost" size="sm">
                              完成作业
                            </Button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="completed">
            <Card>
              <CardHeader>
                <CardTitle>已完成作业</CardTitle>
                <CardDescription>您已完成的作业及成绩。</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <div className="p-4">
                    <div className="grid grid-cols-5 font-medium">
                      <div>标题</div>
                      <div>课程</div>
                      <div>类型</div>
                      <div>截止日期</div>
                      <div>分数</div>
                    </div>
                  </div>
                  <div className="divide-y">
                    {assignments
                      .filter((a) => a.status === "已完成")
                      .map((assignment, i) => (
                        <div key={i} className="p-4 grid grid-cols-5">
                          <div>{assignment.title}</div>
                          <div>{assignment.course}</div>
                          <div>{assignment.type}</div>
                          <div>{assignment.deadline}</div>
                          <div>{assignment.score}</div>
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

