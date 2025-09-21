"use client"

import Link from "next/link"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, LogOut, BarChart, LineChart, PieChart, Users, BookOpen } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"

export default function TeacherAnalyticsPage() {
  const [selectedCourse, setSelectedCourse] = useState("all")
  const [selectedPeriod, setSelectedPeriod] = useState("semester")

  // 模拟课程数据
  const courses = [
    { id: "C001", name: "数学 101" },
    { id: "C002", name: "数学 202" },
    { id: "C003", name: "高等数学 301" },
    { id: "C004", name: "线性代数" },
    { id: "C005", name: "概率论" },
  ]

  // 模拟学生抬头率数据
  const attentionData = [
    { course: "数学 101", avgAttention: 85.2, trend: "+3.5%", lowestPeriod: "15:20-15:35", lowestValue: 65.8 },
    { course: "数学 202", avgAttention: 78.5, trend: "+2.1%", lowestPeriod: "16:10-16:25", lowestValue: 62.3 },
    { course: "高等数学 301", avgAttention: 82.3, trend: "+4.2%", lowestPeriod: "14:45-15:00", lowestValue: 68.5 },
    { course: "线性代数", avgAttention: 76.8, trend: "+1.8%", lowestPeriod: "15:50-16:05", lowestValue: 60.2 },
    { course: "概率论", avgAttention: 80.1, trend: "+2.7%", lowestPeriod: "16:30-16:45", lowestValue: 64.7 },
  ]

  // 模拟学生表现数据
  const studentPerformanceData = [
    { id: "S001", name: "学生1", avgAttention: 88, attendance: 95, assignments: 5, grade: 92 },
    { id: "S002", name: "学生2", avgAttention: 82, attendance: 90, assignments: 4, grade: 85 },
    { id: "S003", name: "学生3", avgAttention: 75, attendance: 85, assignments: 5, grade: 78 },
    { id: "S004", name: "学生4", avgAttention: 90, attendance: 98, assignments: 5, grade: 95 },
    { id: "S005", name: "学生5", avgAttention: 85, attendance: 92, assignments: 4, grade: 88 },
    { id: "S006", name: "学生6", avgAttention: 80, attendance: 88, assignments: 3, grade: 82 },
    { id: "S007", name: "学生7", avgAttention: 87, attendance: 94, assignments: 5, grade: 90 },
    { id: "S008", name: "学生8", avgAttention: 78, attendance: 86, assignments: 4, grade: 80 },
  ]

  // 模拟课堂数据
  const classData = [
    { id: "CL001", course: "数学 101", date: "2024-03-15", avgAttention: 87.5, attendance: 30, duration: "45:20" },
    { id: "CL002", course: "数学 101", date: "2024-03-08", avgAttention: 85.2, attendance: 31, duration: "48:10" },
    { id: "CL003", course: "数学 202", date: "2024-03-14", avgAttention: 78.3, attendance: 26, duration: "50:30" },
    { id: "CL004", course: "高等数学 301", date: "2024-03-13", avgAttention: 82.7, attendance: 24, duration: "47:45" },
    { id: "CL005", course: "线性代数", date: "2024-03-12", avgAttention: 76.5, attendance: 28, duration: "46:15" },
    { id: "CL006", course: "概率论", date: "2024-03-11", avgAttention: 80.8, attendance: 21, duration: "49:30" },
  ]

  // 根据选择的课程筛选数据
  const filteredClassData =
    selectedCourse === "all"
      ? classData
      : classData.filter((cls) => cls.course === courses.find((c) => c.id === selectedCourse)?.name)

  // 计算平均抬头率
  const overallAvgAttention = attentionData.reduce((sum, course) => sum + course.avgAttention, 0) / attentionData.length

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
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">教学分析</h1>
            <p className="text-muted-foreground">查看您课程的详细分析和学生表现</p>
          </div>
          <div className="flex flex-col md:flex-row gap-4 mt-4 md:mt-0">
            <Select value={selectedCourse} onValueChange={setSelectedCourse}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="选择课程" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">所有课程</SelectItem>
                {courses.map((course) => (
                  <SelectItem key={course.id} value={course.id}>
                    {course.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="选择时间段" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">本周</SelectItem>
                <SelectItem value="month">本月</SelectItem>
                <SelectItem value="semester">本学期</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">平均抬头率</CardTitle>
              <BarChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{overallAvgAttention.toFixed(1)}%</div>
              <p className="text-xs text-muted-foreground">较上月增加2.8%</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">课程数</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{courses.length}</div>
              <p className="text-xs text-muted-foreground">本学期</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">学生数</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">127</div>
              <p className="text-xs text-muted-foreground">活跃学生: 118</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">课堂数</CardTitle>
              <LineChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{classData.length}</div>
              <p className="text-xs text-muted-foreground">本学期已完成</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="attention">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="attention">抬头率分析</TabsTrigger>
            <TabsTrigger value="classes">课堂分析</TabsTrigger>
            <TabsTrigger value="students">学生表现</TabsTrigger>
          </TabsList>

          <TabsContent value="attention" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle>抬头率趋势</CardTitle>
                  <CardDescription>各课程抬头率随时间变化</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center border rounded-md">
                    <div className="text-center">
                      <LineChart className="mx-auto h-12 w-12 text-muted-foreground" />
                      <h3 className="mt-2 text-lg font-medium">抬头率趋势图</h3>
                      <p className="text-sm text-muted-foreground">此处将显示抬头率随时间变化的趋势图</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>课程抬头率</CardTitle>
                  <CardDescription>各课程平均抬头率</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {attentionData.map((course, i) => (
                      <div key={i}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium">{course.course}</span>
                          <span className="text-sm font-medium">
                            {course.avgAttention}% <span className="text-green-500">{course.trend}</span>
                          </span>
                        </div>
                        <Progress value={course.avgAttention} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>抬头率分布</CardTitle>
                  <CardDescription>学生抬头率分布情况</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[250px] flex items-center justify-center">
                    <div className="text-center">
                      <PieChart className="mx-auto h-12 w-12 text-muted-foreground" />
                      <h3 className="mt-2 text-lg font-medium">抬头率分布图</h3>
                      <p className="text-sm text-muted-foreground">此处将显示学生抬头率的分布情况</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="border rounded-md p-3">
                      <div className="text-sm text-muted-foreground">抬头率 &gt; 90%</div>
                      <div className="text-xl font-bold">23 名学生</div>
                    </div>
                    <div className="border rounded-md p-3">
                      <div className="text-sm text-muted-foreground">抬头率 &lt; 70%</div>
                      <div className="text-xl font-bold">18 名学生</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="classes" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>课堂分析</CardTitle>
                <CardDescription>各课堂的抬头率和出勤情况</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <div className="p-4">
                    <div className="grid grid-cols-6 font-medium">
                      <div>课程</div>
                      <div>日期</div>
                      <div>时长</div>
                      <div>出勤人数</div>
                      <div>平均抬头率</div>
                      <div>抬头率趋势</div>
                    </div>
                  </div>
                  <div className="divide-y">
                    {filteredClassData.map((cls, i) => (
                      <div key={i} className="p-4 grid grid-cols-6">
                        <div>{cls.course}</div>
                        <div>{cls.date}</div>
                        <div>{cls.duration}</div>
                        <div>{cls.attendance}</div>
                        <div>{cls.avgAttention}%</div>
                        <div>
                          <div className="flex items-center gap-2">
                            <Progress value={cls.avgAttention} className="h-2" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">抬头率最高的课堂</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {Math.max(...filteredClassData.map((cls) => cls.avgAttention))}%
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {filteredClassData.sort((a, b) => b.avgAttention - a.avgAttention)[0]?.course} -
                        {filteredClassData.sort((a, b) => b.avgAttention - a.avgAttention)[0]?.date}
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">抬头率最低的课堂</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {Math.min(...filteredClassData.map((cls) => cls.avgAttention))}%
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {filteredClassData.sort((a, b) => a.avgAttention - b.avgAttention)[0]?.course} -
                        {filteredClassData.sort((a, b) => a.avgAttention - b.avgAttention)[0]?.date}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="students" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>学生表现分析</CardTitle>
                <CardDescription>学生的抬头率、出勤率和成绩分析</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <div className="p-4">
                    <div className="grid grid-cols-6 font-medium">
                      <div>学号</div>
                      <div>姓名</div>
                      <div>平均抬头率</div>
                      <div>出勤率</div>
                      <div>作业完成</div>
                      <div>成绩</div>
                    </div>
                  </div>
                  <div className="divide-y">
                    {studentPerformanceData.map((student, i) => (
                      <div key={i} className="p-4 grid grid-cols-6">
                        <div>{student.id}</div>
                        <div>{student.name}</div>
                        <div>{student.avgAttention}%</div>
                        <div>{student.attendance}%</div>
                        <div>{student.assignments}/5</div>
                        <div>{student.grade}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">抬头率与成绩相关性</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[200px] flex items-center justify-center">
                        <div className="text-center">
                          <LineChart className="mx-auto h-12 w-12 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground mt-2">抬头率与成绩呈正相关</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">出勤率与成绩相关性</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[200px] flex items-center justify-center">
                        <div className="text-center">
                          <LineChart className="mx-auto h-12 w-12 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground mt-2">出勤率与成绩呈正相关</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">作业完成与成绩相关性</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[200px] flex items-center justify-center">
                        <div className="text-center">
                          <LineChart className="mx-auto h-12 w-12 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground mt-2">作业完成与成绩呈强正相关</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

