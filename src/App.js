import React, { useState, useEffect } from "react";
import "./App.css";
// Assuming ShopOwnerForm and ShopOwnerList are in a 'components' directory
import ShopOwnerForm from "./components/ShopOwnerForm";
import ShopOwnerList from "./components/ShopOwnerList";

const App = () => {
  const [owners, setOwners] = useState([]);
  const [editingOwner, setEditingOwner] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchOwners();
  }, []);

  const fetchOwners = async () => {
    try {
      // NOTE: Update the URL if your backend is running elsewhere
      const response = await fetch("http://localhost:8080/shopownerservice");
      const data = await response.json();
      setOwners(data);
    } catch (error) {
      console.error("Error fetching shop owners:", error);
    }
  };

  /**
   * Displays a temporary message using the new styled pop-up.
   * The message is cleared after 3000ms (3 seconds).
   * @param {string} msg - The message content to display.
   */
  const showMessage = (msg) => {
    setMessage(msg);
    // Clear the message after 3 seconds
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="App">
      <h1>🏪 Shop Owner Management</h1>
      
      {/* The styled pop-up notification element */}
      {message && <div className="popup">{message}</div>}
      
      <div className="main-container">
        <ShopOwnerForm
          fetchOwners={fetchOwners}
          editingOwner={editingOwner}
          setEditingOwner={setEditingOwner}
          showMessage={showMessage} // Passed to the form for success/error notifications
        />
        <ShopOwnerList
          owners={owners}
          fetchOwners={fetchOwners}
          setEditingOwner={setEditingOwner}
          showMessage={showMessage} // Passed to the list for delete notifications
        />
      </div>
    </div>
  );
};

export default App;
