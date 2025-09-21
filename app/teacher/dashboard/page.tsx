"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GraduationCap, Upload, BarChart, Users, LogOut, BookOpen, FileText } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function TeacherDashboard() {
  const [selectedFile, setSelectedFile] = useState(null)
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

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0])
    }
  }

  const handleUpload = () => {
    if (selectedFile && selectedCourse) {
      // 在实际应用中，您会将文件上传到服务器
      console.log("上传文件:", {
        file: selectedFile,
        course: selectedCourse,
      })
      alert("视频上传成功!")
      setSelectedFile(null)
    } else {
      alert("请选择课程和文件")
    }
  }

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

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 bg-background border-b">
        <div className="flex h-16 items-center px-4 md:px-6">
          <Link href="/teacher/dashboard" className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6" />
            <span className="font-bold">教师仪表盘</span>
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
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">课程总数</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5</div>
              <p className="text-xs text-muted-foreground">较上学期增加2门</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">学生总数</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">127</div>
              <p className="text-xs text-muted-foreground">较上学期增加14人</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">平均抬头率</CardTitle>
              <BarChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">78.2%</div>
              <p className="text-xs text-muted-foreground">较上月增加5.1%</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">已发布作业</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">18</div>
              <p className="text-xs text-muted-foreground">较上周增加3个</p>
            </CardContent>
          </Card>
        </div>
        <Tabs defaultValue="courses" className="mt-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="courses">我的课程</TabsTrigger>
            <TabsTrigger value="upload">上传视频</TabsTrigger>
            <TabsTrigger value="analytics">抬头率分析</TabsTrigger>
            <TabsTrigger value="assignments">作业管理</TabsTrigger>
          </TabsList>
          <TabsContent value="courses" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>我的课程</CardTitle>
                <CardDescription>查看和管理您的课程。</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <div className="p-4">
                    <div className="grid grid-cols-5 font-medium">
                      <div>课程编号</div>
                      <div>课程名称</div>
                      <div>学生数</div>
                      <div>录像数</div>
                      <div>操作</div>
                    </div>
                  </div>
                  <div className="divide-y">
                    {[
                      { id: "C001", name: "数学 101", students: 32, videos: 8 },
                      { id: "C002", name: "数学 202", students: 28, videos: 6 },
                      { id: "C003", name: "高等数学 301", students: 25, videos: 10 },
                      { id: "C004", name: "线性代数", students: 30, videos: 5 },
                      { id: "C005", name: "概率论", students: 22, videos: 7 },
                    ].map((course, i) => (
                      <div key={i} className="p-4 grid grid-cols-5">
                        <div>{course.id}</div>
                        <div>{course.name}</div>
                        <div>{course.students}</div>
                        <div>{course.videos}</div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            查看详情
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="upload" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>上传课程视频</CardTitle>
                <CardDescription>上传您的课堂录像以分析学生抬头率。</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="course">选择课程</Label>
                  <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                    <SelectTrigger>
                      <SelectValue placeholder="选择课程" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="C001">数学 101</SelectItem>
                      <SelectItem value="C002">数学 202</SelectItem>
                      <SelectItem value="C003">高等数学 301</SelectItem>
                      <SelectItem value="C004">线性代数</SelectItem>
                      <SelectItem value="C005">概率论</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid w-full max-w-sm items-center gap-1.5">
                  <Label htmlFor="video">视频文件</Label>
                  <Input id="video" type="file" accept="video/*" onChange={handleFileChange} />
                </div>
                <div className="flex items-center gap-2">
                  <Button onClick={handleUpload} disabled={!selectedFile || !selectedCourse}>
                    <Upload className="mr-2 h-4 w-4" />
                    上传视频
                  </Button>
                  {selectedFile && <p className="text-sm text-muted-foreground">已选择: {selectedFile.name}</p>}
                </div>

                <div className="rounded-md border mt-6">
                  <div className="p-4">
                    <div className="grid grid-cols-4 font-medium">
                      <div>ID</div>
                      <div>课程</div>
                      <div>上传日期</div>
                      <div>操作</div>
                    </div>
                  </div>
                  <div className="divide-y">
                    {[
                      { id: "V001", course: "数学 101", date: "2024-03-15" },
                      { id: "V002", course: "数学 202", date: "2024-03-12" },
                      { id: "V003", course: "高等数学 301", date: "2024-03-10" },
                      { id: "V004", course: "数学 101", date: "2024-03-08" },
                      { id: "V005", course: "概率论", date: "2024-03-05" },
                    ].map((video, i) => (
                      <div key={i} className="p-4 grid grid-cols-4">
                        <div>{video.id}</div>
                        <div>{video.course}</div>
                        <div>{video.date}</div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            查看分析
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-500">
                            删除
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="analytics" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>抬头率分析</CardTitle>
                <CardDescription>查看您课程的抬头率分析。</CardDescription>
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
                      <SelectItem value="C002">数学 202</SelectItem>
                      <SelectItem value="C003">高等数学 301</SelectItem>
                      <SelectItem value="C004">线性代数</SelectItem>
                      <SelectItem value="C005">概率论</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="video-analytics">选择课堂录像</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="选择录像" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="V001">2024-03-15 课堂</SelectItem>
                      <SelectItem value="V004">2024-03-08 课堂</SelectItem>
                      <SelectItem value="V006">2024-03-01 课堂</SelectItem>
                      <SelectItem value="V008">2024-02-25 课堂</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="h-[300px] flex items-center justify-center border rounded-md">
                  <div className="text-center">
                    <BarChart className="mx-auto h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-2 text-lg font-medium">抬头率随时间变化</h3>
                    <p className="text-sm text-muted-foreground">选择一个课程和视频以查看详细分析</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">班级平均抬头率</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">78.2%</div>
                      <p className="text-xs text-muted-foreground">较上节课增加3.5%</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">抬头率最低时段</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">15:20 - 15:35</div>
                      <p className="text-xs text-muted-foreground">平均抬头率: 65.8%</p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="assignments" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>作业管理</CardTitle>
                <CardDescription>创建和管理课堂作业。</CardDescription>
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
                      <SelectItem value="C002">数学 202</SelectItem>
                      <SelectItem value="C003">高等数学 301</SelectItem>
                      <SelectItem value="C004">线性代数</SelectItem>
                      <SelectItem value="C005">概率论</SelectItem>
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

                <div className="rounded-md border mt-6">
                  <div className="p-4">
                    <div className="grid grid-cols-5 font-medium">
                      <div>ID</div>
                      <div>标题</div>
                      <div>课程</div>
                      <div>截止日期</div>
                      <div>操作</div>
                    </div>
                  </div>
                  <div className="divide-y">
                    {[
                      { id: "A001", title: "第一章习题", course: "数学 101", deadline: "2024-03-20 23:59" },
                      { id: "A002", title: "微积分基础", course: "高等数学 301", deadline: "2024-03-22 23:59" },
                      { id: "A003", title: "线性方程组", course: "线性代数", deadline: "2024-03-25 23:59" },
                      { id: "A004", title: "概率分布", course: "概率论", deadline: "2024-03-28 23:59" },
                      { id: "A005", title: "第二章测验", course: "数学 202", deadline: "2024-03-30 23:59" },
                    ].map((assignment, i) => (
                      <div key={i} className="p-4 grid grid-cols-5">
                        <div>{assignment.id}</div>
                        <div>{assignment.title}</div>
                        <div>{assignment.course}</div>
                        <div>{assignment.deadline}</div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            查看提交
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-500">
                            删除
                          </Button>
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

