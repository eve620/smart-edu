"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GraduationCap, Users, BookOpen, LogOut, UserPlus, Settings, Upload, Video } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function AdminDashboard() {
  const [selectedFile, setSelectedFile] = useState(null)
  const [selectedCourse, setSelectedCourse] = useState("")
  const [selectedTeacher, setSelectedTeacher] = useState("")

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0])
    }
  }

  const handleUpload = () => {
    if (selectedFile && selectedCourse && selectedTeacher) {
      // 在实际应用中，您会将文件上传到服务器
      console.log("上传课程录像:", {
        file: selectedFile,
        course: selectedCourse,
        teacher: selectedTeacher,
      })
      alert("课程录像上传成功!")
      setSelectedFile(null)
    } else {
      alert("请选择课程、教师和文件")
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 bg-background border-b">
        <div className="flex h-16 items-center px-4 md:px-6">
          <Link href="/admin/dashboard" className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6" />
            <span className="font-bold">管理员仪表盘</span>
          </Link>
          <nav className="ml-auto flex gap-4 sm:gap-6">
            <Link href="/admin/dashboard" className="text-sm font-medium hover:underline underline-offset-4">
              仪表盘
            </Link>
            <Link href="/admin/users" className="text-sm font-medium hover:underline underline-offset-4">
              用户
            </Link>
            <Link href="/admin/courses" className="text-sm font-medium hover:underline underline-offset-4">
              课程
            </Link>
            <Link href="/admin/videos" className="text-sm font-medium hover:underline underline-offset-4">
              课堂录像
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
              <CardTitle className="text-sm font-medium">用户总数</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">152</div>
              <p className="text-xs text-muted-foreground">较上学期增加24人</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">课程总数</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">15</div>
              <p className="text-xs text-muted-foreground">较上学期增加3门</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">课堂录像</CardTitle>
              <Video className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">48</div>
              <p className="text-xs text-muted-foreground">较上周增加5个</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">系统状态</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="text-2xl font-bold">98%</div>
                <div className="flex items-center">
                  <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-1" />
                  <span className="text-xs text-muted-foreground">在线</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">所有系统正常运行</p>
            </CardContent>
          </Card>
        </div>
        <Tabs defaultValue="users" className="mt-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="users">用户管理</TabsTrigger>
            <TabsTrigger value="courses">课程管理</TabsTrigger>
            <TabsTrigger value="videos">课堂录像</TabsTrigger>
            <TabsTrigger value="analytics">系统分析</TabsTrigger>
          </TabsList>
          <TabsContent value="users" className="mt-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>用户管理</CardTitle>
                  <CardDescription>管理系统中的所有用户。</CardDescription>
                </div>
                <Button size="sm">
                  <UserPlus className="mr-2 h-4 w-4" />
                  添加用户
                </Button>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <div className="p-4">
                    <div className="grid grid-cols-5 font-medium">
                      <div>ID</div>
                      <div>姓名</div>
                      <div>角色</div>
                      <div>状态</div>
                      <div>操作</div>
                    </div>
                  </div>
                  <div className="divide-y">
                    {[
                      { id: "T001", name: "张三", role: "教师", status: "活跃" },
                      { id: "T002", name: "李四", role: "教师", status: "活跃" },
                      { id: "S001", name: "王五", role: "学生", status: "活跃" },
                      { id: "S002", name: "赵六", role: "学生", status: "非活跃" },
                      { id: "A001", name: "钱七", role: "管理员", status: "活跃" },
                    ].map((user, i) => (
                      <div key={i} className="p-4 grid grid-cols-5">
                        <div>{user.id}</div>
                        <div>{user.name}</div>
                        <div>{user.role}</div>
                        <div>
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              user.status === "活跃" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                            }`}
                          >
                            {user.status}
                          </span>
                        </div>
                        <div>
                          <Button variant="ghost" size="sm">
                            编辑
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="courses" className="mt-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>课程管理</CardTitle>
                  <CardDescription>管理系统中的所有课程。</CardDescription>
                </div>
                <Button size="sm">
                  <BookOpen className="mr-2 h-4 w-4" />
                  添加课程
                </Button>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <div className="p-4">
                    <div className="grid grid-cols-6 font-medium">
                      <div>ID</div>
                      <div>课程名称</div>
                      <div>教师</div>
                      <div>学生数</div>
                      <div>录像数</div>
                      <div>操作</div>
                    </div>
                  </div>
                  <div className="divide-y">
                    {[
                      { id: "C001", name: "数学 101", instructor: "张教授", students: 32, videos: 8 },
                      { id: "C002", name: "物理 202", instructor: "李教授", students: 28, videos: 12 },
                      { id: "C003", name: "计算机科学 301", instructor: "王教授", students: 35, videos: 15 },
                      { id: "C004", name: "生物学 101", instructor: "刘教授", students: 30, videos: 7 },
                      { id: "C005", name: "化学 202", instructor: "陈教授", students: 25, videos: 6 },
                    ].map((course, i) => (
                      <div key={i} className="p-4 grid grid-cols-6">
                        <div>{course.id}</div>
                        <div>{course.name}</div>
                        <div>{course.instructor}</div>
                        <div>{course.students}</div>
                        <div>{course.videos}</div>
                        <div>
                          <Button variant="ghost" size="sm">
                            编辑
                          </Button>
                        </div>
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
                <CardTitle>课堂录像管理</CardTitle>
                <CardDescription>上传和管理课堂录像。</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="course">选择课程</Label>
                    <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择课程" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="C001">数学 101</SelectItem>
                        <SelectItem value="C002">物理 202</SelectItem>
                        <SelectItem value="C003">计算机科学 301</SelectItem>
                        <SelectItem value="C004">生物学 101</SelectItem>
                        <SelectItem value="C005">化学 202</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="teacher">选择教师</Label>
                    <Select value={selectedTeacher} onValueChange={setSelectedTeacher}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择教师" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="T001">张教授</SelectItem>
                        <SelectItem value="T002">李教授</SelectItem>
                        <SelectItem value="T003">王教授</SelectItem>
                        <SelectItem value="T004">刘教授</SelectItem>
                        <SelectItem value="T005">陈教授</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="video">上传课堂录像</Label>
                  <Input id="video" type="file" accept="video/*" onChange={handleFileChange} />
                </div>
                <div className="flex items-center gap-2">
                  <Button onClick={handleUpload} disabled={!selectedFile || !selectedCourse || !selectedTeacher}>
                    <Upload className="mr-2 h-4 w-4" />
                    上传录像
                  </Button>
                  {selectedFile && <p className="text-sm text-muted-foreground">已选择: {selectedFile.name}</p>}
                </div>

                <div className="rounded-md border mt-6">
                  <div className="p-4">
                    <div className="grid grid-cols-5 font-medium">
                      <div>ID</div>
                      <div>课程</div>
                      <div>教师</div>
                      <div>上传日期</div>
                      <div>操作</div>
                    </div>
                  </div>
                  <div className="divide-y">
                    {[
                      { id: "V001", course: "数学 101", teacher: "张教授", date: "2024-03-15" },
                      { id: "V002", course: "物理 202", teacher: "李教授", date: "2024-03-14" },
                      { id: "V003", course: "计算机科学 301", teacher: "王教授", date: "2024-03-13" },
                      { id: "V004", course: "数学 101", teacher: "张教授", date: "2024-03-12" },
                      { id: "V005", course: "生物学 101", teacher: "刘教授", date: "2024-03-11" },
                    ].map((video, i) => (
                      <div key={i} className="p-4 grid grid-cols-5">
                        <div>{video.id}</div>
                        <div>{video.course}</div>
                        <div>{video.teacher}</div>
                        <div>{video.date}</div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            查看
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
                <CardTitle>系统分析</CardTitle>
                <CardDescription>查看系统性能和使用情况分析。</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium mb-2">系统使用率</h3>
                    <div className="flex items-center gap-2">
                      <Progress value={65} className="h-2" />
                      <span className="text-sm">65%</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium mb-2">存储空间</h3>
                    <div className="flex items-center gap-2">
                      <Progress value={42} className="h-2" />
                      <span className="text-sm">42%</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium mb-2">处理能力</h3>
                    <div className="flex items-center gap-2">
                      <Progress value={78} className="h-2" />
                      <span className="text-sm">78%</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    <div className="border rounded-md p-4">
                      <h3 className="text-sm font-medium mb-2">活跃用户（过去24小时）</h3>
                      <div className="h-[150px] flex items-center justify-center">
                        <div className="text-center">
                          <Users className="mx-auto h-12 w-12 text-muted-foreground" />
                          <p className="mt-2 text-2xl font-bold">87</p>
                        </div>
                      </div>
                    </div>
                    <div className="border rounded-md p-4">
                      <h3 className="text-sm font-medium mb-2">视频处理队列</h3>
                      <div className="h-[150px] flex items-center justify-center">
                        <div className="text-center">
                          <Settings className="mx-auto h-12 w-12 text-muted-foreground" />
                          <p className="mt-2 text-2xl font-bold">3</p>
                          <p className="text-sm text-muted-foreground">队列中的视频</p>
                        </div>
                      </div>
                    </div>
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

