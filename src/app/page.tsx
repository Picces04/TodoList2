'use client'

import { useEffect, useState } from 'react'
import './lib/fontawesome'
import ThemeSwitcher from './components/ThemeSwitcher'
import Header from './components/Header'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import SvgLogo from './components/SvgLogo'

export default function App() {
  type Task = {
    text: string
    completed: boolean
  }
  const [currentTime, setCurrentTime] = useState<string | null>(null)
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState<Task[]>([])
  const [theme, setTheme] = useState('standard')
  const [deletingIndex, setDeletingIndex] = useState<number | null>(null) // Thêm trạng thái để theo dõi task đang xóa

  useEffect(() => {
    const storedTasks = localStorage.getItem('tasks')
    if (storedTasks) {
      try {
        const parsed: unknown = JSON.parse(storedTasks)
        const restoredTasks: Task[] = Array.isArray(parsed)
          ? parsed.map(t =>
              typeof t === 'string'
                ? { text: t.replace(' (Completed)', ''), completed: t.includes('(Completed)') }
                : (t as Task)
            )
          : []
        setTasks(restoredTasks)
      } catch {
        setTasks([])
      }
    }
    const now = new Date()
    setCurrentTime(`${now.toLocaleTimeString()} - ${now.toLocaleDateString()}`)
  }, [])

  const handleSubmit = () => {
    if (task.trim() === '') return
    const newTasks = [...tasks, { text: task, completed: false }]
    setTasks(newTasks)
    localStorage.setItem('tasks', JSON.stringify(newTasks))
    setTask('')
  }

  const deleteTask = (index: number) => {
    setDeletingIndex(index) // Đặt chỉ số của task đang xóa
    setTimeout(() => {
      const newTasks = tasks.filter((_, i) => i !== index)
      setTasks(newTasks)
      localStorage.setItem('tasks', JSON.stringify(newTasks))
      setDeletingIndex(null) // Reset sau khi xóa
    }, 500) // Trì hoãn 500ms để hiệu ứng fall hoàn tất
  }

  const completeTask = (index: number) => {
    const newTasks = [...tasks]
    newTasks[index].completed = true
    setTasks(newTasks)
    localStorage.setItem('tasks', JSON.stringify(newTasks))
  }

  const deleteAllCompleted = () => {
    const newTasks = tasks.filter(task => !task.completed)
    setTasks(newTasks)
    localStorage.setItem('tasks', JSON.stringify(newTasks))
  }

  const completedCount = tasks.filter(task => task.completed).length

  return (
    <div className={`main flex flex-col h-full min-h-screen ${theme}`}>
      <SvgLogo />
      <ThemeSwitcher theme={theme} onChange={setTheme} />
      <Header />
      <TaskInput 
        theme={theme} 
        task={task} 
        setTask={setTask} 
        handleSubmit={handleSubmit} />
      {currentTime && (
        <div className="real-time text-center text-lg font-mono mb-3">{currentTime}</div>
      )}
      {completedCount >= 2 && (
        <div className="text-center">
          <button
            className="mb-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 w-[250px]"
            onClick={deleteAllCompleted}
          >
            Delete All Completed ({completedCount})
          </button>
        </div>
      )}
      <TaskList 
        tasks={tasks} 
        theme={theme} 
        completeTask={completeTask} 
        deleteTask={deleteTask} 
        deletingIndex={deletingIndex} // Truyền deletingIndex xuống TaskList
      />
    </div>
  )
}