"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, LogOut, BookOpen, BarChart, FileText, Clock } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function StudentCoursesPage() {
  // 模拟课程数据
  const courses = [
    {
      id: "C001",
      name: "数学 101",
      instructor: "张教授",
      description: "基础数学入门课程",
      semester: "2024春季",
      attendance: 92,
      attention: 85,
      assignments: {
        completed: 4,
        total: 5,
      },
      grade: 88,
    },
    {
      id: "C002",
      name: "物理 202",
      instructor: "李教授",
      description: "中级物理学课程",
      semester: "2024春季",
      attendance: 88,
      attention: 78,
      assignments: {
        completed: 3,
        total: 4,
      },
      grade: 82,
    },
    {
      id: "C003",
      name: "计算机科学 301",
      instructor: "王教授",
      description: "高级计算机科学课程",
      semester: "2024春季",
      attendance: 95,
      attention: 92,
      assignments: {
        completed: 5,
        total: 6,
      },
      grade: 94,
    },
  ]

  const [selectedCourse, setSelectedCourse] = useState(courses[0])

  // 模拟课堂数据
  const classes = [
    { id: "CL001", title: "第1课 - 函数基础", date: "2024-03-15", duration: "45:20", attention: 87, attended: true },
    { id: "CL002", title: "第2课 - 导数概念", date: "2024-03-08", duration: "48:10", attention: 85, attended: true },
    { id: "CL003", title: "第3课 - 微分应用", date: "2024-03-01", duration: "50:30", attention: 83, attended: true },
    { id: "CL004", title: "第4课 - 积分基础", date: "2024-02-23", duration: "47:45", attention: 84, attended: true },
    { id: "CL005", title: "第5课 - 积分技巧", date: "2024-03-22", duration: "50:00", attention: null, attended: false },
  ]

  // 模拟作业数据
  const assignments = [
    { id: "A001", title: "第一章习题", type: "选择题", deadline: "2024-03-20 23:59", status: "已完成", score: 92 },
    { id: "A002", title: "第二章测验", type: "选择题", deadline: "2024-03-15 23:59", status: "已完成", score: 85 },
    { id: "A003", title: "函数应用", type: "问答题", deadline: "2024-03-10 23:59", status: "已完成", score: 88 },
    { id: "A004", title: "微积分基础", type: "问答题", deadline: "2024-03-05 23:59", status: "已完成", score: 90 },
    { id: "A005", title: "期中测验", type: "混合", deadline: "2024-03-25 23:59", status: "未完成", score: null },
  ]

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
        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-1/4">
            <Card>
              <CardHeader>
                <CardTitle>我的课程</CardTitle>
                <CardDescription>选择一个课程查看详情</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {courses.map((course) => (
                    <Button
                      key={course.id}
                      variant={selectedCourse.id === course.id ? "default" : "outline"}
                      className="w-full justify-start"
                      onClick={() => setSelectedCourse(course)}
                    >
                      <BookOpen className="mr-2 h-4 w-4" />
                      {course.name}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="w-full md:w-3/4">
            <div className="mb-6">
              <h1 className="text-2xl font-bold">{selectedCourse.name}</h1>
              <p className="text-muted-foreground">{selectedCourse.description}</p>
              <p className="text-sm text-muted-foreground mt-1">
                授课教师: {selectedCourse.instructor} | 学期: {selectedCourse.semester}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-4 mb-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">出勤率</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{selectedCourse.attendance}%</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">抬头率</CardTitle>
                  <BarChart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{selectedCourse.attention}%</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">作业完成</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {selectedCourse.assignments.completed}/{selectedCourse.assignments.total}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">当前成绩</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{selectedCourse.grade}</div>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="classes">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="classes">课堂记录</TabsTrigger>
                <TabsTrigger value="assignments">作业</TabsTrigger>
              </TabsList>

              <TabsContent value="classes" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>课堂记录</CardTitle>
                    <CardDescription>{selectedCourse.name} 的课堂记录和抬头率</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-md border">
                      <div className="p-4">
                        <div className="grid grid-cols-5 font-medium">
                          <div>课堂</div>
                          <div>日期</div>
                          <div>时长</div>
                          <div>出勤</div>
                          <div>抬头率</div>
                        </div>
                      </div>
                      <div className="divide-y">
                        {classes.map((classItem, i) => (
                          <div key={i} className="p-4 grid grid-cols-5">
                            <div>{classItem.title}</div>
                            <div>{classItem.date}</div>
                            <div>{classItem.duration}</div>
                            <div>
                              <span
                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                  classItem.attended ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                                }`}
                              >
                                {classItem.attended ? "已出勤" : "未出勤"}
                              </span>
                            </div>
                            <div>
                              {classItem.attention !== null ? (
                                <div className="flex items-center gap-2">
                                  <Progress value={classItem.attention} className="h-2" />
                                  <span>{classItem.attention}%</span>
                                </div>
                              ) : (
                                <span className="text-muted-foreground">-</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="assignments" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>作业</CardTitle>
                    <CardDescription>{selectedCourse.name} 的作业及完成情况</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-md border">
                      <div className="p-4">
                        <div className="grid grid-cols-5 font-medium">
                          <div>标题</div>
                          <div>类型</div>
                          <div>截止日期</div>
                          <div>状态</div>
                          <div>分数</div>
                        </div>
                      </div>
                      <div className="divide-y">
                        {assignments.map((assignment, i) => (
                          <div key={i} className="p-4 grid grid-cols-5">
                            <div>{assignment.title}</div>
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
                            <div>{assignment.score !== null ? assignment.score : "-"}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  )
}

