import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import { useState } from "react";

import Sidebar from "./components/Sidebar/Sidebar";
import Header from "./components/Header/Header";
import AddMovieForm from "./components/AddMovieForm/AddMovieForm";

import Home from "./pages/Home";
import Library from "./pages/Library";
import Favorites from "./pages/Favorites";
import Stats from "./pages/Stats";

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const { pathname } = useLocation();

  const showHeader = pathname === "/" || pathname === "/library";

  return (
    <div className="layout">
      <Sidebar />
      
      <main className="content">
        {showHeader && <Header onAddClick={() => setIsFormOpen(true)} />}
        {isFormOpen && <AddMovieForm onClose={() => setIsFormOpen(false)} />}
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