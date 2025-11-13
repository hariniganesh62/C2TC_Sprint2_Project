import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
    <div className="container">
      <Link className="navbar-brand" to="/">Shop Owner Portal</Link>
      <div>
        <Link className="btn btn-outline-light me-2" to="/">Owners</Link>
        <Link className="btn btn-outline-light" to="/add">Add Owner</Link>
      </div>
    </div>
  </nav>
);

export default Navbar;
