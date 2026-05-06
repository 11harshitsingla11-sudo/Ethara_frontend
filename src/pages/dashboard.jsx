import React, { useEffect, useState } from "react"
import api from "../services/api"
import Navbar from "../components/Navbar"

function Dashboard() {

  const [projects, setProjects] = useState([])
  const [tasks, setTasks] = useState([])

  const loadData = async () => {

    const projectRes = await api.get("/project")
    const taskRes = await api.get("/task")

    setProjects(projectRes.data)
    setTasks(taskRes.data)
  }

  useEffect(() => {
    loadData()
  }, [])

  const completed =
    tasks.filter(task => task.status === "completed").length

  const pending =
    tasks.filter(task => task.status !== "completed").length

  return (
    <div>
        <Navbar />
    

    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-4 gap-4">

        <div className="bg-white shadow rounded p-4">
          Total Projects: {projects.length}
        </div>

        <div className="bg-white shadow rounded p-4">
          Total Tasks: {tasks.length}
        </div>

        <div className="bg-green-100 rounded p-4">
          Completed: {completed}
        </div>

        <div className="bg-yellow-100 rounded p-4">
          Pending: {pending}
        </div>

      </div>

    </div>
    </div>
  )
}

export default Dashboard