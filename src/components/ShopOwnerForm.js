import React, { useState, useEffect } from "react";
import "./ShopOwnerForm.css";

const ShopOwnerForm = ({ fetchOwners, editingOwner, setEditingOwner, showMessage }) => {
  const [ownerId, setOwnerId] = useState("");
  const [shopName, setShopName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    if (editingOwner) {
      setOwnerId(editingOwner.ownerId);
      setShopName(editingOwner.shopName);
      setOwnerName(editingOwner.ownerName);
      setEmail(editingOwner.email);
      setPhone(editingOwner.phone);
      setGstNumber(editingOwner.gstNumber);
      setAddress(editingOwner.address);
    } else {
      clearForm();
    }
  }, [editingOwner]);

  const clearForm = () => {
    setOwnerId("");
    setShopName("");
    setOwnerName("");
    setEmail("");
    setPhone("");
    setGstNumber("");
    setAddress("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const owner = { ownerId, shopName, ownerName, email, phone, gstNumber, address };

    try {
      if (editingOwner) {
        await fetch(`http://localhost:8080/shopownerservice/${ownerId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(owner),
        });
        showMessage("✅ Data updated successfully!");
      } else {
        await fetch("http://localhost:8080/shopownerservice", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(owner),
        });
        showMessage("🎉 Data added successfully!");
      }
      fetchOwners();
      setEditingOwner(null);
      clearForm();
    } catch (error) {
      console.error("Error saving shop owner:", error);
      showMessage("❌ Something went wrong!");
    }
  };

  return (
    <div className="form-container">
      <h2>{editingOwner ? "✏️ Edit Shop Owner" : "➕ Add Shop Owner"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={ownerId}
          onChange={(e) => setOwnerId(e.target.value)}
          placeholder="Owner ID"
          required
          disabled={!!editingOwner}
        />
        <input
          type="text"
          value={shopName}
          onChange={(e) => setShopName(e.target.value)}
          placeholder="Shop Name"
          required
        />
        <input
          type="text"
          value={ownerName}
          onChange={(e) => setOwnerName(e.target.value)}
          placeholder="Owner Name"
          required
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone"
          required
        />
        <input
          type="text"
          value={gstNumber}
          onChange={(e) => setGstNumber(e.target.value)}
          placeholder="GST Number"
          required
        />
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Address"
          required
        />
        <button type="submit">{editingOwner ? "Update Owner" : "Add Owner"}</button>
      </form>
    </div>
  );
};

export default ShopOwnerForm;
