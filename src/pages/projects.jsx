import React, {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from
  "react-router-dom";

import api from "../services/api";

const Project =
  () => {
    const navigate =
      useNavigate();

    const [
      title,
      setTitle
    ] =
      useState("");

    const [
      description,
      setDescription
    ] =
      useState("");

    const [
      projects,
      setProjects
    ] =
      useState([]);

    const loadProjects =
      async () => {
        try {
          const res =
            await api.get(
              "/project"
            );

          setProjects(
            res.data
          );

        } catch (
          error
        ) {
          console.log(
            error
          );
        }
      };

    const createProject =
      async () => {
        try {
          await api.post(
            "/project",
            {
              title:
                title,

              description:
                description
            }
          );

          setTitle("");

          setDescription(
            ""
          );

          loadProjects();

        } catch (
          error
        ) {
          console.log(
            error
          );
        }
      };

    useEffect(
      () => {
        loadProjects();
      },
      []
    );

    return (
      <div className="min-h-screen bg-slate-100">

        <nav className="bg-slate-900 text-white px-10 py-4 flex justify-between shadow-lg">

          <h1 className="text-3xl font-bold">
            Ethara.AI
          </h1>

          <div className="flex gap-8 items-center">

            <button>
              Dashboard
            </button>

            <button>
              Projects
            </button>

            <button
              onClick={() =>
                navigate(
                  "/tasks"
                )
              }
            >
              Tasks
            </button>

            <button
              onClick={() =>
                navigate(
                  "/"
                )
              }
              className="bg-red-500 px-4 py-2 rounded-lg"
            >
              Logout
            </button>

          </div>

        </nav>

        <div className="p-8">

          <h1 className="text-4xl font-bold mb-6">
            Projects
          </h1>

          <div className="bg-white shadow rounded-xl p-6 mb-8 flex gap-4">

            <input
              value={
                title
              }
              onChange={(
                e
              ) =>
                setTitle(
                  e.target
                    .value
                )
              }
              placeholder="Project title"
              className="border p-3 rounded w-full"
            />

            <input
              value={
                description
              }
              onChange={(
                e
              ) =>
                setDescription(
                  e.target
                    .value
                )
              }
              placeholder="Description"
              className="border p-3 rounded w-full"
            />

            <button
              onClick={
                createProject
              }
              className="bg-blue-600 text-white px-8 rounded-lg"
            >
              Create
            </button>

          </div>

          <div className="grid grid-cols-3 gap-4">

            {projects.map(
              (
                project
              ) => (
                <div
                  key={
                    project._id
                  }
                  className="bg-white shadow rounded-xl p-5"
                >

                  <h2 className="text-xl font-bold mb-2">
                    {
                      project.title
                    }
                  </h2>

                  <p className="text-gray-500">
                    {
                      project.description
                    }
                  </p>

                </div>
              )
            )}

          </div>

        </div>

      </div>
    );
  };

export default Project;