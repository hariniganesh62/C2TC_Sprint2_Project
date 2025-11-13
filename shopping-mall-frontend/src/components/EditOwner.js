import React, { useEffect, useState } from "react";
import { getOwnerById, updateOwner } from "../Services/OwnerService";
import { useParams, useNavigate } from "react-router-dom";

const EditOwner = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [owner, setOwner] = useState({});

  useEffect(() => {
    getOwnerById(id).then((res) => setOwner(res.data));
  }, [id]);

  const handleChange = (e) => setOwner({ ...owner, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateOwner(id, owner)
      .then(() => {
        alert("Owner updated successfully!");
        navigate("/");
      })
      .catch(() => alert("Update failed"));
  };

  return (
    <div className="container mt-4">
      <h2>Edit Shop Owner</h2>
      <form onSubmit={handleSubmit}>
        {["name", "shopName", "email", "password", "phoneNumber", "address"].map((field) => (
          <input
            key={field}
            className="form-control mb-2"
            name={field}
            value={owner[field] || ""}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            type={field === "password" ? "password" : "text"}
            onChange={handleChange}
          />
        ))}
        <button className="btn btn-warning">Update Owner</button>
      </form>
    </div>
  );
};

export default EditOwner;
