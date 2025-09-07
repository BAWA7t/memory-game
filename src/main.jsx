import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./App.css";
import CardGrid from "./Components/GameBoard";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CardGrid />
  </StrictMode>
);
