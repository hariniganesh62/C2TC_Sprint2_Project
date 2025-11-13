import React, { useState } from "react";
import { addOwner } from "../Services/OwnerService";
import { useNavigate } from "react-router-dom";

const AddOwner = () => {
  const [owner, setOwner] = useState({
    name: "",
    shopName: "",
    email: "",
    password: "",
    phoneNumber: "",
    address: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => setOwner({ ...owner, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    addOwner(owner)
      .then(() => {
        alert("Owner added successfully!");
        navigate("/");
      })
      .catch(() => alert("Error adding owner"));
  };

  return (
    <div className="container mt-4">
      <h2>Add Shop Owner</h2>
      <form onSubmit={handleSubmit}>
        {["name", "shopName", "email", "password", "phoneNumber", "address"].map((field) => (
          <input
            key={field}
            className="form-control mb-2"
            name={field}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            type={field === "password" ? "password" : "text"}
            onChange={handleChange}
          />
        ))}
        <button className="btn btn-primary">Add Owner</button>
      </form>
    </div>
  );
};

export default AddOwner;
