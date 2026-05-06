import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/navbar";
import api from "../services/api";

const Tasks = () => {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);

  const [selectedProject, setSelectedProject] = useState("");
  const [taskTitle, setTaskTitle] = useState("");
  const [assignedTo, setAssignedTo] = useState("");

  useEffect(() => {
    fetchProjects();
    fetchTasks();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await api.get("/project");

      console.log("Projects:", res.data);

      setProjects(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await api.get("/task");

      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createTask = async () => {
    if (!selectedProject || !taskTitle || !assignedTo) {
      alert("Fill all fields");
      return;
    }

    try {
      await api.post("/task", {
        Project_id: selectedProject,
        title: taskTitle,
        description: taskTitle,
        status: "pending",
        assigned_to: assignedTo,
      });

      setSelectedProject("");
      setTaskTitle("");
      setAssignedTo("");

      fetchTasks();

      alert("Task created");
    } catch (error) {
      console.log(error.response?.data || error);
    }
  };

  return (
    <div>
      <Navbar />

      <div className="p-8">

        <h1 className="text-4xl font-bold mb-8">
          Tasks
        </h1>

        <div className="bg-white shadow rounded-2xl p-6 mb-8 flex gap-4">

          <select
            value={selectedProject}
            onChange={(e) =>
              setSelectedProject(e.target.value)
            }
            className="border p-3 rounded-lg w-52"
          >
            <option value="">
              Select Project
            </option>

            {projects.map((project) => (
              <option
                key={project._id}
                value={project._id}
              >
                {project.title}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Task"
            value={taskTitle}
            onChange={(e) =>
              setTaskTitle(e.target.value)
            }
            className="border p-3 rounded-lg w-52"
          />

          <input
            type="text"
            placeholder="Assigned To"
            value={assignedTo}
            onChange={(e) =>
              setAssignedTo(e.target.value)
            }
            className="border p-3 rounded-lg w-52"
          />

          <button
            onClick={createTask}
            className="bg-blue-600 text-white px-8 rounded-lg"
          >
            Create
          </button>

        </div>

        <div className="grid grid-cols-4 gap-4">

          {tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white shadow rounded-xl p-4"
            >
              <p className="font-semibold">
                Task: {task.title}
              </p>

              <p className="mt-2">
                Assigned: {task.assigned_to}
              </p>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default Tasks;