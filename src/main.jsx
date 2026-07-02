import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App";
import Dashboard from "./Dashboard";
import Moreinfo from "./Moreinfo";
import MovieList from "./MovieList";
import Player from "./Player";

const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);

root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        {" "}
      </Route>
      <Route path="/dashboard" element={<Dashboard />}>
        {" "}
      </Route>
      <Route path="/moreinfo" element={<Moreinfo />}></Route>
      <Route path="/movielist" element={<MovieList />}>
        {" "}
      </Route>
      <Route path="/player" element={<Player />}></Route>
    </Routes>
  </BrowserRouter>,
);
