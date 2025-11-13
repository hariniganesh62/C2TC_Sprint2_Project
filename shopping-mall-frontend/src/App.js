import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import OwnerList from "./components/OwnerList";
import AddOwner from "./components/AddOwner";
import EditOwner from "./components/EditOwner";

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<OwnerList />} />
        <Route path="/add" element={<AddOwner />} />
        <Route path="/edit/:id" element={<EditOwner />} />
      </Routes>
    </Router>
  );
};

export default App;
