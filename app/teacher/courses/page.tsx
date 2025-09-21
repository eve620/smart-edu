"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, LogOut, BookOpen, Users, Video, FileText, BarChart } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"

export default function TeacherCoursesPage() {
  // 模拟课程数据
  const courses = [
    {
      id: "C001",
      name: "数学 101",
      description: "基础数学入门课程",
      semester: "2024春季",
      students: 32,
      videos: 8,
      assignments: 5,
      avgAttention: 85.2,
    },
    {
      id: "C002",
      name: "数学 202",
      description: "中级数学课程",
      semester: "2024春季",
      students: 28,
      videos: 6,
      assignments: 4,
      avgAttention: 78.5,
    },
    {
      id: "C003",
      name: "高等数学 301",
      description: "高级数学课程",
      semester: "2024春季",
      students: 25,
      videos: 10,
      assignments: 6,
      avgAttention: 82.3,
    },
    {
      id: "C004",
      name: "线性代数",
      description: "线性代数基础课程",
      semester: "2024春季",
      students: 30,
      videos: 5,
      assignments: 3,
      avgAttention: 76.8,
    },
    {
      id: "C005",
      name: "概率论",
      description: "概率论与数理统计",
      semester: "2024春季",
      students: 22,
      videos: 7,
      assignments: 4,
      avgAttention: 80.1,
    },
  ]

  const [selectedCourse, setSelectedCourse] = useState(courses[0])

  // 模拟学生数据
  const students = [
    { id: "S001", name: "学生1", attendance: 95, attention: 88, assignments: 5, grade: 92 },
    { id: "S002", name: "学生2", attendance: 90, attention: 82, assignments: 4, grade: 85 },
    { id: "S003", name: "学生3", attendance: 85, attention: 75, assignments: 5, grade: 78 },
    { id: "S004", name: "学生4", attendance: 98, attention: 90, assignments: 5, grade: 95 },
    { id: "S005", name: "学生5", attendance: 92, attention: 85, assignments: 4, grade: 88 },
    { id: "S006", name: "学生6", attendance: 88, attention: 80, assignments: 3, grade: 82 },
    { id: "S007", name: "学生7", attendance: 94, attention: 87, assignments: 5, grade: 90 },
    { id: "S008", name: "学生8", attendance: 86, attention: 78, assignments: 4, grade: 80 },
  ]

  // 模拟视频数据
  const videos = [
    { id: "V001", title: "第1课 - 函数基础", date: "2024-03-15", duration: "45:20", attention: 87.5 },
    { id: "V002", title: "第2课 - 导数概念", date: "2024-03-08", duration: "48:10", attention: 85.2 },
    { id: "V003", title: "第3课 - 微分应用", date: "2024-03-01", duration: "50:30", attention: 83.8 },
    { id: "V004", title: "第4课 - 积分基础", date: "2024-02-23", duration: "47:45", attention: 84.5 },
  ]

  // 模拟作业数据
  const assignments = [
    { id: "A001", title: "第一章习题", type: "选择题", deadline: "2024-03-20 23:59", submitted: 28, total: 32 },
    { id: "A002", title: "第二章测验", type: "选择题", deadline: "2024-03-15 23:59", submitted: 30, total: 32 },
    { id: "A003", title: "函数应用", type: "问答题", deadline: "2024-03-10 23:59", submitted: 29, total: 32 },
    { id: "A004", title: "微积分基础", type: "问答题", deadline: "2024-03-05 23:59", submitted: 31, total: 32 },
    { id: "A005", title: "期中测验", type: "混合", deadline: "2024-02-28 23:59", submitted: 32, total: 32 },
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
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold">{selectedCourse.name}</h1>
                <p className="text-muted-foreground">{selectedCourse.description}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Video className="mr-2 h-4 w-4" />
                  上传视频
                </Button>
                <Button>
                  <FileText className="mr-2 h-4 w-4" />
                  发布作业
                </Button>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-4 mb-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">学生数</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{selectedCourse.students}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">课堂录像</CardTitle>
                  <Video className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{selectedCourse.videos}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">作业</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{selectedCourse.assignments}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">平均抬头率</CardTitle>
                  <BarChart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{selectedCourse.avgAttention}%</div>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="students">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="students">学生</TabsTrigger>
                <TabsTrigger value="videos">课堂录像</TabsTrigger>
                <TabsTrigger value="assignments">作业</TabsTrigger>
              </TabsList>

              <TabsContent value="students" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>学生列表</CardTitle>
                    <CardDescription>{selectedCourse.name} 的学生及其表现</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-md border">
                      <div className="p-4">
                        <div className="grid grid-cols-6 font-medium">
                          <div>学号</div>
                          <div>姓名</div>
                          <div>出勤率</div>
                          <div>抬头率</div>
                          <div>作业完成</div>
                          <div>成绩</div>
                        </div>
                      </div>
                      <div className="divide-y">
                        {students.map((student, i) => (
                          <div key={i} className="p-4 grid grid-cols-6">
                            <div>{student.id}</div>
                            <div>{student.name}</div>
                            <div>{student.attendance}%</div>
                            <div>{student.attention}%</div>
                            <div>
                              {student.assignments}/{selectedCourse.assignments}
                            </div>
                            <div>{student.grade}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="videos" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>课堂录像</CardTitle>
                    <CardDescription>{selectedCourse.name} 的课堂录像及抬头率分析</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-md border">
                      <div className="p-4">
                        <div className="grid grid-cols-5 font-medium">
                          <div>ID</div>
                          <div>标题</div>
                          <div>日期</div>
                          <div>时长</div>
                          <div>平均抬头率</div>
                        </div>
                      </div>
                      <div className="divide-y">
                        {videos.map((video, i) => (
                          <div key={i} className="p-4 grid grid-cols-5">
                            <div>{video.id}</div>
                            <div>{video.title}</div>
                            <div>{video.date}</div>
                            <div>{video.duration}</div>
                            <div>
                              <div className="flex items-center gap-2">
                                <Progress value={video.attention} className="h-2" />
                                <span>{video.attention}%</span>
                              </div>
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
                    <CardDescription>{selectedCourse.name} 的作业及提交情况</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-md border">
                      <div className="p-4">
                        <div className="grid grid-cols-5 font-medium">
                          <div>ID</div>
                          <div>标题</div>
                          <div>类型</div>
                          <div>截止日期</div>
                          <div>提交情况</div>
                        </div>
                      </div>
                      <div className="divide-y">
                        {assignments.map((assignment, i) => (
                          <div key={i} className="p-4 grid grid-cols-5">
                            <div>{assignment.id}</div>
                            <div>{assignment.title}</div>
                            <div>{assignment.type}</div>
                            <div>{assignment.deadline}</div>
                            <div>
                              <div className="flex items-center gap-2">
                                <Progress value={(assignment.submitted / assignment.total) * 100} className="h-2" />
                                <span>
                                  {assignment.submitted}/{assignment.total}
                                </span>
                              </div>
                            </div>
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

