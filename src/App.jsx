import "./App.css";
import { Routes, Route } from "react-router-dom";


import Sidebar from "./components/Sidebar/Sidebar";
import MovieCard from "./components/MovieCard/MovieCard";


import Home from "./pages/Home";
import Library from "./pages/Library";
import Favorites from "./pages/Favorites";
import Stats from "./pages/Stats";




function App() {
  return (
    <div className="layout">
      <Sidebar />
     <main className="content">
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/library" element={<Library />} />
    <Route path="/favorites" element={<Favorites />} />
    <Route path="/stats" element={<Stats />} />
  </Routes>
</main>
    </div>
  );
}

export default App;
