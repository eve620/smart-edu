"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card"
import { GraduationCap, LogOut, Search, Upload, Play, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function AdminVideosPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCourse, setSelectedCourse] = useState("")
  const [selectedTeacher, setSelectedTeacher] = useState("")
  const [selectedFile, setSelectedFile] = useState(null)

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

  // 模拟视频数据
  const videos = [
    {
      id: "V001",
      title: "数学101 - 第1课",
      course: "数学 101",
      teacher: "张教授",
      date: "2024-03-15",
      duration: "45:20",
      size: "256MB",
      status: "已处理",
    },
    {
      id: "V002",
      title: "物理202 - 第1课",
      course: "物理 202",
      teacher: "李教授",
      date: "2024-03-14",
      duration: "50:15",
      size: "320MB",
      status: "已处理",
    },
    {
      id: "V003",
      title: "计算机科学301 - 第1课",
      course: "计算机科学 301",
      teacher: "王教授",
      date: "2024-03-13",
      duration: "55:30",
      size: "350MB",
      status: "已处理",
    },
    {
      id: "V004",
      title: "数学101 - 第2课",
      course: "数学 101",
      teacher: "张教授",
      date: "2024-03-12",
      duration: "48:10",
      size: "280MB",
      status: "已处理",
    },
    {
      id: "V005",
      title: "生物学101 - 第1课",
      course: "生物学 101",
      teacher: "刘教授",
      date: "2024-03-11",
      duration: "52:45",
      size: "310MB",
      status: "已处理",
    },
    {
      id: "V006",
      title: "化学202 - 第1课",
      course: "化学 202",
      teacher: "陈教授",
      date: "2024-03-10",
      duration: "47:30",
      size: "290MB",
      status: "处理中",
    },
    {
      id: "V007",
      title: "历史101 - 第1课",
      course: "历史 101",
      teacher: "赵教授",
      date: "2024-03-09",
      duration: "51:20",
      size: "305MB",
      status: "已处理",
    },
    {
      id: "V008",
      title: "英语202 - 第1课",
      course: "英语 202",
      teacher: "钱教授",
      date: "2024-03-08",
      duration: "49:15",
      size: "295MB",
      status: "处理中",
    },
  ]

  const filteredVideos = videos.filter((video) => {
    const matchesSearch =
      video.title.includes(searchTerm) ||
      video.id.includes(searchTerm) ||
      video.course.includes(searchTerm) ||
      video.teacher.includes(searchTerm)
    const matchesCourse = !selectedCourse || video.course.includes(selectedCourse)
    return matchesSearch && matchesCourse
  })

  // 模拟课程数据
  const courses = [
    { id: "C001", name: "数学 101" },
    { id: "C002", name: "物理 202" },
    { id: "C003", name: "计算机科学 301" },
    { id: "C004", name: "生物学 101" },
    { id: "C005", name: "化学 202" },
    { id: "C006", name: "历史 101" },
    { id: "C007", name: "英语 202" },
  ]

  // 模拟教师数据
  const teachers = [
    { id: "T001", name: "张教授" },
    { id: "T002", name: "李教授" },
    { id: "T003", name: "王教授" },
    { id: "T004", name: "刘教授" },
    { id: "T005", name: "陈教授" },
    { id: "T006", name: "赵教授" },
    { id: "T007", name: "钱教授" },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 bg-background border-b">
        <div className="flex h-16 items-center px-4 md:px-6">
          <Link href="/admin/dashboard" className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6" />
            <span className="font-bold">管理员</span>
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
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">课堂录像管理</h1>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Upload className="mr-2 h-4 w-4" />
                上传录像
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
              <DialogHeader>
                <DialogTitle>上传课堂录像</DialogTitle>
                <DialogDescription>选择课程、教师并上传录像文件。</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="video-course" className="text-right">
                    课程
                  </Label>
                  <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="选择课程" />
                    </SelectTrigger>
                    <SelectContent>
                      {courses.map((course) => (
                        <SelectItem key={course.id} value={course.id}>
                          {course.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="video-teacher" className="text-right">
                    教师
                  </Label>
                  <Select value={selectedTeacher} onValueChange={setSelectedTeacher}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="选择教师" />
                    </SelectTrigger>
                    <SelectContent>
                      {teachers.map((teacher) => (
                        <SelectItem key={teacher.id} value={teacher.id}>
                          {teacher.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="video-title" className="text-right">
                    标题
                  </Label>
                  <Input id="video-title" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="video-file" className="text-right">
                    视频文件
                  </Label>
                  <Input
                    id="video-file"
                    type="file"
                    accept="video/*"
                    onChange={handleFileChange}
                    className="col-span-3"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  type="submit"
                  onClick={handleUpload}
                  disabled={!selectedFile || !selectedCourse || !selectedTeacher}
                >
                  上传
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 w-full md:w-1/2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="搜索录像..."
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
                <div className="grid grid-cols-7 font-medium">
                  <div>ID</div>
                  <div>标题</div>
                  <div>课程</div>
                  <div>教师</div>
                  <div>上传日期</div>
                  <div>状态</div>
                  <div>操作</div>
                </div>
              </div>
              <div className="divide-y">
                {filteredVideos.map((video, i) => (
                  <div key={i} className="p-4 grid grid-cols-7">
                    <div>{video.id}</div>
                    <div>{video.title}</div>
                    <div>{video.course}</div>
                    <div>{video.teacher}</div>
                    <div>{video.date}</div>
                    <div>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          video.status === "已处理" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {video.status}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Play className="h-4 w-4" />
                      </Button>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" className="text-red-500">
                            <X className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>确认删除</DialogTitle>
                            <DialogDescription>您确定要删除视频 {video.title} 吗？此操作无法撤销。</DialogDescription>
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
          <CardFooter className="flex justify-between">
            <div className="text-sm text-muted-foreground">
              显示 {filteredVideos.length} 个视频中的 {filteredVideos.length} 个
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>
                上一页
              </Button>
              <Button variant="outline" size="sm" disabled>
                下一页
              </Button>
            </div>
          </CardFooter>
        </Card>
      </main>
    </div>
  )
}

