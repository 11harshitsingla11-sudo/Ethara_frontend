import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Dashboard from "./pages/dashboard";
import Login from "./pages/login";
import Project from "./pages/projects";
import Tasks from "./pages/tasks";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/admin"
          element={<Dashboard />}
        />

        <Route
          path="/member"
          element={<Dashboard />}
        />

        <Route
          path="/projects"
          element={<Project />}
        />

        <Route
          path="/tasks"
          element={<Tasks />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;