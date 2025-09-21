"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card"
import { GraduationCap, LogOut, BookOpen, Search, Pencil, X, Check } from "lucide-react"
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
import { Textarea } from "@/components/ui/textarea"

export default function AdminCoursesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [isEditing, setIsEditing] = useState(null)
  const [editData, setEditData] = useState({
    id: "",
    name: "",
    description: "",
    instructor: "",
    semester: "",
    capacity: "",
  })

  // 模拟课程数据
  const courses = [
    {
      id: "C001",
      name: "数学 101",
      description: "基础数学入门课程",
      instructor: "张教授",
      semester: "2024春季",
      capacity: 40,
      students: 32,
      videos: 8,
    },
    {
      id: "C002",
      name: "物理 202",
      description: "中级物理学课程",
      instructor: "李教授",
      semester: "2024春季",
      capacity: 35,
      students: 28,
      videos: 12,
    },
    {
      id: "C003",
      name: "计算机科学 301",
      description: "高级计算机科学课程",
      instructor: "王教授",
      semester: "2024春季",
      capacity: 45,
      students: 35,
      videos: 15,
    },
    {
      id: "C004",
      name: "生物学 101",
      description: "基础生物学入门课程",
      instructor: "刘教授",
      semester: "2024春季",
      capacity: 40,
      students: 30,
      videos: 7,
    },
    {
      id: "C005",
      name: "化学 202",
      description: "中级化学课程",
      instructor: "陈教授",
      semester: "2024春季",
      capacity: 30,
      students: 25,
      videos: 6,
    },
    {
      id: "C006",
      name: "历史 101",
      description: "基础历史入门课程",
      instructor: "赵教授",
      semester: "2024春季",
      capacity: 50,
      students: 42,
      videos: 9,
    },
    {
      id: "C007",
      name: "英语 202",
      description: "中级英语课程",
      instructor: "钱教授",
      semester: "2024春季",
      capacity: 35,
      students: 30,
      videos: 14,
    },
  ]

  const filteredCourses = courses.filter((course) => {
    return course.name.includes(searchTerm) || course.id.includes(searchTerm) || course.instructor.includes(searchTerm)
  })

  const handleEditCourse = (course) => {
    setIsEditing(course.id)
    setEditData({
      id: course.id,
      name: course.name,
      description: course.description,
      instructor: course.instructor,
      semester: course.semester,
      capacity: course.capacity,
    })
  }

  const handleSaveEdit = () => {
    // 在实际应用中，您会将更改保存到数据库
    console.log("保存课程编辑:", editData)
    alert("课程信息已更新")
    setIsEditing(null)
  }

  const handleCancelEdit = () => {
    setIsEditing(null)
  }

  const handleAddCourse = (formData) => {
    // 在实际应用中，您会将新课程添加到数据库
    console.log("添加新课程:", formData)
    alert("新课程已添加")
  }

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
          <h1 className="text-2xl font-bold">课程管理</h1>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <BookOpen className="mr-2 h-4 w-4" />
                添加课程
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
              <DialogHeader>
                <DialogTitle>添加新课程</DialogTitle>
                <DialogDescription>填写以下信息创建新课程。</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="course-name" className="text-right">
                    课程名称
                  </Label>
                  <Input id="course-name" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="course-description" className="text-right">
                    课程描述
                  </Label>
                  <Textarea id="course-description" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="course-instructor" className="text-right">
                    授课教师
                  </Label>
                  <Select>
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
                  <Label htmlFor="course-semester" className="text-right">
                    学期
                  </Label>
                  <Select>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="选择学期" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024-spring">2024春季</SelectItem>
                      <SelectItem value="2024-fall">2024秋季</SelectItem>
                      <SelectItem value="2025-spring">2025春季</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="course-capacity" className="text-right">
                    容量
                  </Label>
                  <Input id="course-capacity" type="number" className="col-span-3" />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={() => handleAddCourse({})}>
                  创建课程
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
                  placeholder="搜索课程..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full"
                />
              </div>
              <Select>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="学期" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">所有学期</SelectItem>
                  <SelectItem value="2024-spring">2024春季</SelectItem>
                  <SelectItem value="2024-fall">2024秋季</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <div className="p-4">
                <div className="grid grid-cols-7 font-medium">
                  <div>ID</div>
                  <div>课程名称</div>
                  <div>教师</div>
                  <div>学期</div>
                  <div>学生数/容量</div>
                  <div>录像数</div>
                  <div>操作</div>
                </div>
              </div>
              <div className="divide-y">
                {filteredCourses.map((course, i) => (
                  <div key={i} className="p-4 grid grid-cols-7">
                    {isEditing === course.id ? (
                      <>
                        <div>{editData.id}</div>
                        <div>
                          <Input
                            value={editData.name}
                            onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                            className="h-8"
                          />
                        </div>
                        <div>
                          <Select
                            value={editData.instructor}
                            onValueChange={(value) => setEditData({ ...editData, instructor: value })}
                          >
                            <SelectTrigger className="h-8">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {teachers.map((teacher) => (
                                <SelectItem key={teacher.id} value={teacher.name}>
                                  {teacher.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Select
                            value={editData.semester}
                            onValueChange={(value) => setEditData({ ...editData, semester: value })}
                          >
                            <SelectTrigger className="h-8">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="2024春季">2024春季</SelectItem>
                              <SelectItem value="2024秋季">2024秋季</SelectItem>
                              <SelectItem value="2025春季">2025春季</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Input
                            value={editData.capacity}
                            onChange={(e) => setEditData({ ...editData, capacity: e.target.value })}
                            className="h-8"
                            type="number"
                          />
                        </div>
                        <div>{course.videos}</div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" onClick={handleSaveEdit}>
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={handleCancelEdit}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </>
                    ) : (
                      <>
                        <div>{course.id}</div>
                        <div>{course.name}</div>
                        <div>{course.instructor}</div>
                        <div>{course.semester}</div>
                        <div>
                          {course.students}/{course.capacity}
                        </div>
                        <div>{course.videos}</div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" onClick={() => handleEditCourse(course)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm" className="text-red-500">
                                删除
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>确认删除</DialogTitle>
                                <DialogDescription>
                                  您确定要删除课程 {course.name} 吗？此操作无法撤销。
                                </DialogDescription>
                              </DialogHeader>
                              <DialogFooter>
                                <Button variant="outline">取消</Button>
                                <Button variant="destructive">删除</Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <div className="text-sm text-muted-foreground">
              显示 {filteredCourses.length} 个课程中的 {filteredCourses.length} 个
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

