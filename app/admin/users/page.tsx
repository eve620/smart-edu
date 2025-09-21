"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card"
import { GraduationCap, LogOut, UserPlus, Search, X, Check, Pencil } from "lucide-react"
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function AdminUsersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterRole, setFilterRole] = useState("all")
  const [isEditing, setIsEditing] = useState(null)
  const [editData, setEditData] = useState({
    id: "",
    name: "",
    email: "",
    role: "",
    status: "",
  })

  // 模拟用户数据
  const users = [
    { id: "T001", name: "张三", email: "zhang@example.com", role: "教师", status: "活跃" },
    { id: "T002", name: "李四", email: "li@example.com", role: "教师", status: "活跃" },
    { id: "T003", name: "王五", email: "wang@example.com", role: "教师", status: "非活跃" },
    { id: "S001", name: "赵六", email: "zhao@example.com", role: "学生", status: "活跃" },
    { id: "S002", name: "钱七", email: "qian@example.com", role: "学生", status: "活跃" },
    { id: "S003", name: "孙八", email: "sun@example.com", role: "学生", status: "非活跃" },
    { id: "S004", name: "周九", email: "zhou@example.com", role: "学生", status: "活跃" },
    { id: "S005", name: "吴十", email: "wu@example.com", role: "学生", status: "活跃" },
    { id: "A001", name: "郑十一", email: "zheng@example.com", role: "管理员", status: "活跃" },
  ]

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.includes(searchTerm) || user.id.includes(searchTerm) || user.email.includes(searchTerm)
    const matchesRole = filterRole === "all" || user.role === filterRole
    return matchesSearch && matchesRole
  })

  const handleEditUser = (user) => {
    setIsEditing(user.id)
    setEditData({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
    })
  }

  const handleSaveEdit = () => {
    // 在实际应用中，您会将更改保存到数据库
    console.log("保存用户编辑:", editData)
    alert("用户信息已更新")
    setIsEditing(null)
  }

  const handleCancelEdit = () => {
    setIsEditing(null)
  }

  const handleAddUser = (formData) => {
    // 在实际应用中，您会将新用户添加到数据库
    console.log("添加新用户:", formData)
    alert("新用户已添加")
  }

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
          <h1 className="text-2xl font-bold">用户管理</h1>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <UserPlus className="mr-2 h-4 w-4" />
                添加用户
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>添加新用户</DialogTitle>
                <DialogDescription>填写以下信息创建新用户账户。</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    姓名
                  </Label>
                  <Input id="name" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="email" className="text-right">
                    邮箱
                  </Label>
                  <Input id="email" type="email" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="role" className="text-right">
                    角色
                  </Label>
                  <Select>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="选择角色" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">学生</SelectItem>
                      <SelectItem value="teacher">教师</SelectItem>
                      <SelectItem value="admin">管理员</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="password" className="text-right">
                    初始密码
                  </Label>
                  <Input id="password" type="password" className="col-span-3" />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={() => handleAddUser({})}>
                  创建用户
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
                  placeholder="搜索用户..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full"
                />
              </div>
              <Select value={filterRole} onValueChange={setFilterRole}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="筛选角色" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">所有角色</SelectItem>
                  <SelectItem value="学生">学生</SelectItem>
                  <SelectItem value="教师">教师</SelectItem>
                  <SelectItem value="管理员">管理员</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all">
              <TabsList className="mb-4">
                <TabsTrigger value="all">所有用户</TabsTrigger>
                <TabsTrigger value="active">活跃用户</TabsTrigger>
                <TabsTrigger value="inactive">非活跃用户</TabsTrigger>
              </TabsList>

              <TabsContent value="all">
                <div className="rounded-md border">
                  <div className="p-4">
                    <div className="grid grid-cols-6 font-medium">
                      <div>ID</div>
                      <div>姓名</div>
                      <div>邮箱</div>
                      <div>角色</div>
                      <div>状态</div>
                      <div>操作</div>
                    </div>
                  </div>
                  <div className="divide-y">
                    {filteredUsers.map((user, i) => (
                      <div key={i} className="p-4 grid grid-cols-6">
                        {isEditing === user.id ? (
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
                              <Input
                                value={editData.email}
                                onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                                className="h-8"
                              />
                            </div>
                            <div>
                              <Select
                                value={editData.role}
                                onValueChange={(value) => setEditData({ ...editData, role: value })}
                              >
                                <SelectTrigger className="h-8">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="学生">学生</SelectItem>
                                  <SelectItem value="教师">教师</SelectItem>
                                  <SelectItem value="管理员">管理员</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Select
                                value={editData.status}
                                onValueChange={(value) => setEditData({ ...editData, status: value })}
                              >
                                <SelectTrigger className="h-8">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="活跃">活跃</SelectItem>
                                  <SelectItem value="非活跃">非活跃</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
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
                            <div>{user.id}</div>
                            <div>{user.name}</div>
                            <div>{user.email}</div>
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
                            <div className="flex gap-2">
                              <Button variant="ghost" size="sm" onClick={() => handleEditUser(user)}>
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
                                      您确定要删除用户 {user.name} 吗？此操作无法撤销。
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
              </TabsContent>

              <TabsContent value="active">
                <div className="rounded-md border">
                  <div className="p-4">
                    <div className="grid grid-cols-6 font-medium">
                      <div>ID</div>
                      <div>姓名</div>
                      <div>邮箱</div>
                      <div>角色</div>
                      <div>状态</div>
                      <div>操作</div>
                    </div>
                  </div>
                  <div className="divide-y">
                    {filteredUsers
                      .filter((user) => user.status === "活跃")
                      .map((user, i) => (
                        <div key={i} className="p-4 grid grid-cols-6">
                          <div>{user.id}</div>
                          <div>{user.name}</div>
                          <div>{user.email}</div>
                          <div>{user.role}</div>
                          <div>
                            <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-green-100 text-green-800">
                              {user.status}
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm" onClick={() => handleEditUser(user)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-red-500">
                              删除
                            </Button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="inactive">
                <div className="rounded-md border">
                  <div className="p-4">
                    <div className="grid grid-cols-6 font-medium">
                      <div>ID</div>
                      <div>姓名</div>
                      <div>邮箱</div>
                      <div>角色</div>
                      <div>状态</div>
                      <div>操作</div>
                    </div>
                  </div>
                  <div className="divide-y">
                    {filteredUsers
                      .filter((user) => user.status === "非活跃")
                      .map((user, i) => (
                        <div key={i} className="p-4 grid grid-cols-6">
                          <div>{user.id}</div>
                          <div>{user.name}</div>
                          <div>{user.email}</div>
                          <div>{user.role}</div>
                          <div>
                            <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-red-100 text-red-800">
                              {user.status}
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm" onClick={() => handleEditUser(user)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-red-500">
                              删除
                            </Button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
          <CardFooter className="flex justify-between">
            <div className="text-sm text-muted-foreground">
              显示 {filteredUsers.length} 个用户中的 {filteredUsers.length} 个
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

