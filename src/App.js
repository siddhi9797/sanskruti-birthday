import { BrowserRouter, Routes, Route } from "react-router-dom";
import MusicPlayer from "./components/MusicPlayer";

import Home from "./pages/Home";
import Wishes from "./pages/Wishes";
import Gallery from "./pages/Gallery";
import Memories from "./pages/Memories";
import Surprise from "./pages/Surprise";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <MusicPlayer />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wishes" element={<Wishes />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/memories" element={<Memories />} />
        <Route path="/surprise" element={<Surprise />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
