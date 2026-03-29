import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Teammember from "./Components/teammember";
import Students from "./Components/Students";
import Dashboard from "./Components/dashboard";
import Courses from "./Components/courses";
import 'bootstrap/dist/css/bootstrap.min.css';

import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/teammember" element={<Teammember />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/students" element={<Students />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;