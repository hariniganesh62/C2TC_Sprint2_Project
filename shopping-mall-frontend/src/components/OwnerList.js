import React, { useEffect, useState } from "react";
import { getOwners, deleteOwner } from "../Services/OwnerService";
import { Link } from "react-router-dom";

const OwnerList = () => {
  const [owners, setOwners] = useState([]);

  useEffect(() => {
    loadOwners();
  }, []);

  const loadOwners = () => {
    getOwners()
      .then((res) => setOwners(res.data))
      .catch((err) => console.error(err));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this owner?")) {
      deleteOwner(id).then(() => loadOwners());
    }
  };

  return (
    <div className="container mt-4">
      <h2>Shop Owners List</h2>
      <table className="table table-bordered mt-3">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Shop Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {owners.map((owner) => (
            <tr key={owner.id}>
              <td>{owner.id}</td>
              <td>{owner.name}</td>
              <td>{owner.shopName}</td>
              <td>{owner.email}</td>
              <td>{owner.phoneNumber}</td>
              <td>{owner.address}</td>
              <td>
                <Link to={`/edit/${owner.id}`} className="btn btn-warning btn-sm me-2">Edit</Link>
                <button onClick={() => handleDelete(owner.id)} className="btn btn-danger btn-sm">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OwnerList;
