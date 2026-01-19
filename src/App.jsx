import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home/Home";
import Blog from "./pages/Blog/Blog";
import Template from "./pages/Tepmlate/Template";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route index element={<Home/>} /> {}
          <Route path="blog" element={<Blog/>} />
          <Route path="template" element={<Template/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;