import React from "react";
import {  Routes, Route } from "react-router";
import "./App.css";

import Layout_Task from "./Task/Layout_Task";
import Home_Task from "./Task/Home_Task";
import About_Task from "./Task/About_Task";
import Skills_Task from "./Task/Skills_Task";
import Projects_Task from "./Task/Projects_Task";
import Contact_Task from "./Task/Contact_Task";
import Login_Task from "./Task/Login_Task";
import Accordian_Task from "./Task/Accordian_Task";

function App() {
  return (
   
      <Routes>
        <Route path="/" element={<Layout_Task />}>
          <Route index element={<Home_Task />} />
          <Route path="about" element={<About_Task />} />
          <Route path="skills" element={<Skills_Task />} />
          <Route path="projects" element={<Projects_Task />} />
          <Route path="contact" element={<Contact_Task />} />
          <Route path="Login" element={<Login_Task />} />
          <Route path="Accordian" element={<Accordian_Task />} />
        </Route>
      </Routes>

  );
}

export default App;