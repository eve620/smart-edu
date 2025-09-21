"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GraduationCap, Upload, BarChart, BookOpen, LogOut, FileText } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"

export default function StudentDashboard() {
  const [selectedFile, setSelectedFile] = useState(null)
  const [selectedCourse, setSelectedCourse] = useState("")
  const [selectedAssignment, setSelectedAssignment] = useState("")
  const [selectedOption, setSelectedOption] = useState("")
  const [essayAnswer, setEssayAnswer] = useState("")

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0])
    }
  }

  const handleUpload = () => {
    if (selectedFile) {
      // 在实际应用中，您会将文件上传到服务器
      console.log("上传照片:", selectedFile)
      alert("照片上传成功!")
      setSelectedFile(null)
    }
  }

  const handleSubmitAnswer = () => {
    if (!selectedCourse || !selectedAssignment) {
      alert("请选择课程和作业")
      return
    }

    // 获取当前选中的作业
    const assignment = assignments.find((a) => a.id === selectedAssignment)

    if (assignment.type === "choice" && !selectedOption) {
      alert("请选择一个答案")
      return
    }

    if (assignment.type === "essay" && !essayAnswer.trim()) {
      alert("请输入您的答案")
      return
    }

    // 在实际应用中，您会将答案发送到服务器
    console.log("提交答案:", {
      course: selectedCourse,
      assignment: selectedAssignment,
      answer: assignment.type === "choice" ? selectedOption : essayAnswer,
    })
    alert("答案提交成功!")

    // 重置表单
    setSelectedOption("")
    setEssayAnswer("")
  }

  // 模拟作业数据
  const assignments = [
    {
      id: "A001",
      title: "第一章习题",
      course: "C001",
      deadline: "2024-03-20 23:59",
      type: "choice",
      question: "以下哪个是二次函数的标准形式?",
      options: ["y = ax + b", "y = ax² + bx + c", "y = a/x", "y = a^x"],
    },
    {
      id: "A002",
      title: "微积分基础",
      course: "C003",
      deadline: "2024-03-22 23:59",
      type: "essay",
      question: "请解释导数的几何意义，并举例说明。",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 bg-background border-b">
        <div className="flex h-16 items-center px-4 md:px-6">
          <Link href="/student/dashboard" className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6" />
            <span className="font-bold">学生仪表盘</span>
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
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">已选课程</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">本学期</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">平均抬头率</CardTitle>
              <BarChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">82.5%</div>
              <p className="text-xs text-muted-foreground">较上月增加3.2%</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">待完成作业</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5</div>
              <p className="text-xs text-muted-foreground">本周到期: 2</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">资料完成度</CardTitle>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="h-4 w-4 text-muted-foreground"
              >
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="text-2xl font-bold">75%</div>
                <Progress value={75} className="h-2" />
              </div>
              <p className="text-xs text-muted-foreground">上传您的照片以完成</p>
            </CardContent>
          </Card>
        </div>
        <Tabs defaultValue="courses" className="mt-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="courses">我的课程</TabsTrigger>
            <TabsTrigger value="upload">上传照片</TabsTrigger>
            <TabsTrigger value="analytics">抬头率分析</TabsTrigger>
            <TabsTrigger value="assignments">作业</TabsTrigger>
          </TabsList>
          <TabsContent value="courses" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>我的课程</CardTitle>
                <CardDescription>查看您当前的课程和出勤状态。</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <div className="p-4">
                    <div className="grid grid-cols-4 font-medium">
                      <div>课程</div>
                      <div>教师</div>
                      <div>出勤率</div>
                      <div>抬头率</div>
                    </div>
                  </div>
                  <div className="divide-y">
                    <div className="p-4 grid grid-cols-4">
                      <div>数学 101</div>
                      <div>张教授</div>
                      <div>92%</div>
                      <div>85%</div>
                    </div>
                    <div className="p-4 grid grid-cols-4">
                      <div>物理 202</div>
                      <div>李教授</div>
                      <div>88%</div>
                      <div>78%</div>
                    </div>
                    <div className="p-4 grid grid-cols-4">
                      <div>计算机科学 301</div>
                      <div>王教授</div>
                      <div>95%</div>
                      <div>92%</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="upload" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>上传您的照片</CardTitle>
                <CardDescription>为抬头率检测系统上传您的清晰面部照片。</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid w-full max-w-sm items-center gap-1.5">
                  <Label htmlFor="photo">照片</Label>
                  <Input id="photo" type="file" accept="image/*" onChange={handleFileChange} />
                </div>
                <div className="flex items-center gap-2">
                  <Button onClick={handleUpload} disabled={!selectedFile}>
                    <Upload className="mr-2 h-4 w-4" />
                    上传照片
                  </Button>
                  {selectedFile && <p className="text-sm text-muted-foreground">已选择: {selectedFile.name}</p>}
                </div>

                <div className="mt-6 p-4 border rounded-md">
                  <h3 className="text-sm font-medium mb-2">照片要求</h3>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc pl-5">
                    <li>请上传您的正面清晰照片</li>
                    <li>照片应该在良好的光线条件下拍摄</li>
                    <li>面部应该清晰可见，没有遮挡</li>
                    <li>照片将仅用于课堂抬头率检测</li>
                    <li>您的照片信息将受到保护</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="analytics" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>我的抬头率分析</CardTitle>
                <CardDescription>查看您在所有课程中的抬头率分析。</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="course-analytics">选择课程</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="选择课程" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="C001">数学 101</SelectItem>
                      <SelectItem value="C002">物理 202</SelectItem>
                      <SelectItem value="C003">计算机科学 301</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="video-analytics">选择课堂</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="选择课堂" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="V001">2024-03-15 课堂</SelectItem>
                      <SelectItem value="V004">2024-03-08 课堂</SelectItem>
                      <SelectItem value="V006">2024-03-01 课堂</SelectItem>
                      <SelectItem value="V008">2024-02-25 课堂</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium mb-2">数学 101</h3>
                    <div className="flex items-center gap-2">
                      <Progress value={85} className="h-2" />
                      <span className="text-sm">85%</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium mb-2">物理 202</h3>
                    <div className="flex items-center gap-2">
                      <Progress value={78} className="h-2" />
                      <span className="text-sm">78%</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium mb-2">计算机科学 301</h3>
                    <div className="flex items-center gap-2">
                      <Progress value={92} className="h-2" />
                      <span className="text-sm">92%</span>
                    </div>
                  </div>
                  <div className="h-[200px] mt-6 border rounded-md flex items-center justify-center">
                    <div className="text-center">
                      <BarChart className="mx-auto h-12 w-12 text-muted-foreground" />
                      <h3 className="mt-2 text-lg font-medium">抬头率随时间变化</h3>
                      <p className="text-sm text-muted-foreground">您的抬头率在本学期提高了7%</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="assignments" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>作业</CardTitle>
                <CardDescription>查看和完成您的课程作业。</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="assignment-course">选择课程</Label>
                  <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                    <SelectTrigger>
                      <SelectValue placeholder="选择课程" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="C001">数学 101</SelectItem>
                      <SelectItem value="C002">物理 202</SelectItem>
                      <SelectItem value="C003">计算机科学 301</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="assignment-select">选择作业</Label>
                  <Select value={selectedAssignment} onValueChange={setSelectedAssignment}>
                    <SelectTrigger>
                      <SelectValue placeholder="选择作业" />
                    </SelectTrigger>
                    <SelectContent>
                      {assignments
                        .filter((a) => !selectedCourse || a.course === selectedCourse)
                        .map((assignment) => (
                          <SelectItem key={assignment.id} value={assignment.id}>
                            {assignment.title} ({assignment.type === "choice" ? "选择题" : "问答题"})
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedAssignment && (
                  <div className="border rounded-md p-4 space-y-4">
                    {(() => {
                      const assignment = assignments.find((a) => a.id === selectedAssignment)
                      if (!assignment) return null

                      return (
                        <>
                          <div>
                            <h3 className="font-medium">{assignment.title}</h3>
                            <p className="text-sm text-muted-foreground">截止日期: {assignment.deadline}</p>
                          </div>

                          <div className="space-y-2">
                            <p className="font-medium">问题:</p>
                            <p>{assignment.question}</p>
                          </div>

                          {assignment.type === "choice" ? (
                            <div className="space-y-2">
                              <p className="font-medium">选择答案:</p>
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
                              <p className="font-medium">您的答案:</p>
                              <Textarea
                                placeholder="输入您的答案"
                                value={essayAnswer}
                                onChange={(e) => setEssayAnswer(e.target.value)}
                                rows={5}
                              />
                            </div>
                          )}

                          <Button onClick={handleSubmitAnswer}>提交答案</Button>
                        </>
                      )
                    })()}
                  </div>
                )}

                <div className="rounded-md border mt-6">
                  <div className="p-4">
                    <div className="grid grid-cols-5 font-medium">
                      <div>作业</div>
                      <div>课程</div>
                      <div>类型</div>
                      <div>截止日期</div>
                      <div>状态</div>
                    </div>
                  </div>
                  <div className="divide-y">
                    {[
                      {
                        title: "第一章习题",
                        course: "数学 101",
                        type: "选择题",
                        deadline: "2024-03-20 23:59",
                        status: "未完成",
                      },
                      {
                        title: "微积分基础",
                        course: "计算机科学 301",
                        type: "问答题",
                        deadline: "2024-03-22 23:59",
                        status: "未完成",
                      },
                      {
                        title: "物理实验报告",
                        course: "物理 202",
                        type: "问答题",
                        deadline: "2024-03-18 23:59",
                        status: "已完成",
                      },
                      {
                        title: "编程作业",
                        course: "计算机科学 301",
                        type: "问答题",
                        deadline: "2024-03-15 23:59",
                        status: "已完成",
                      },
                      {
                        title: "概率问题集",
                        course: "数学 101",
                        type: "选择题",
                        deadline: "2024-03-10 23:59",
                        status: "已完成",
                      },
                    ].map((assignment, i) => (
                      <div key={i} className="p-4 grid grid-cols-5">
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

