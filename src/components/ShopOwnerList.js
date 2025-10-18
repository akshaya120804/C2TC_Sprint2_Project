import React from "react";
import "./ShopOwnerList.css";

const ShopOwnerList = ({ owners, fetchOwners, setEditingOwner, showMessage }) => {
  const handleDelete = async (id) => {
    if (!window.confirm("❌ Are you sure you want to delete this owner?")) return;
    try {
      await fetch(`http://localhost:8080/shopownerservice/${id}`, { method: "DELETE" });
      showMessage("🗑️ Data deleted successfully!");
      fetchOwners();
    } catch (error) {
      console.error("Error deleting shop owner:", error);
      showMessage("❌ Something went wrong!");
    }
  };

  return (
    <div className="owner-list-container">
      <h2>📋 Shop Owner Records</h2>
      {owners.length === 0 ? (
        <p className="no-data">No shop owners available.</p>
      ) : (
        <div className="owner-grid">
          {owners.map((owner) => (
            <div key={owner.ownerId} className="owner-card">
              <h3>{owner.shopName}</h3>
              <p>👤 <strong>Owner:</strong> {owner.ownerName}</p>
              <p>🆔 <strong>ID:</strong> {owner.ownerId}</p>
              <p>📧 <strong>Email:</strong> {owner.email}</p>
              <p>📞 <strong>Phone:</strong> {owner.phone}</p>
              <p>🧾 <strong>GST:</strong> {owner.gstNumber}</p>
              <p>📍 <strong>Address:</strong> {owner.address}</p>
              <div className="card-buttons">
                <button className="edit-btn" onClick={() => setEditingOwner(owner)}>✏️ Edit</button>
                <button className="delete-btn" onClick={() => handleDelete(owner.ownerId)}>🗑️ Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShopOwnerList;
