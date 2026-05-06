import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Login = () => {
  const navigate = useNavigate();

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const formData =
        new FormData();

      formData.append(
        "username",
        username
      );

      formData.append(
        "password",
        password
      );

      const response =
        await api.post(
          "/users/login",
          formData
        );

      localStorage.setItem(
        "token",
        response.data.access_token
      );

      const role =
        response.data.Role
          ?.toLowerCase();

      if (
        role === "admin"
      ) {
        navigate(
          "/admin"
        );
      } else {
        navigate(
          "/member"
        );
      }

    } catch (error) {
      alert(
        "Invalid credentials"
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">

      <form
        onSubmit={
          handleLogin
        }
        className="bg-white w-[420] p-10 rounded-2xl shadow-xl"
      >

        <h1 className="text-4xl font-bold text-center mb-2">
          Ethara.AI
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Welcome Back
        </p>

        <input
          type="text"
          placeholder="Username"
          value={
            username
          }
          onChange={(
            e
          ) =>
            setUsername(
              e.target
                .value
            )
          }
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          value={
            password
          }
          onChange={(
            e
          ) =>
            setPassword(
              e.target
                .value
            )
          }
          className="w-full border p-3 rounded mb-6"
        />

        <button
          className="w-full bg-black text-white p-3 rounded"
        >
          Login
        </button>

      </form>

    </div>
  );
};

export default Login;