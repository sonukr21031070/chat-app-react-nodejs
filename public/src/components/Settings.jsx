import React, { useState } from "react";

export default function Settings({ onClose }) {
  const [activeTab, setActiveTab] = useState("profile");
  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      background: "rgba(0,0,0,0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000,
    }}>
      <div style={{
        background: "#222831",
        borderRadius: 12,
        padding: 32,
        minWidth: 350,
        color: "#fff",
        boxShadow: "0 2px 16px #0008"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ margin: 0 }}>Settings</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#fff", fontSize: 22, cursor: "pointer" }}>&times;</button>
        </div>
        <div style={{ display: "flex", gap: 16, margin: "24px 0" }}>
          <button onClick={() => setActiveTab("profile")} style={{ background: activeTab === "profile" ? "#393e46" : "#222831", color: "#fff", border: "none", padding: "8px 16px", borderRadius: 6, cursor: "pointer" }}>Update Profile</button>
          <button onClick={() => setActiveTab("password")} style={{ background: activeTab === "password" ? "#393e46" : "#222831", color: "#fff", border: "none", padding: "8px 16px", borderRadius: 6, cursor: "pointer" }}>Change Password</button>
          <button onClick={() => setActiveTab("bio")} style={{ background: activeTab === "bio" ? "#393e46" : "#222831", color: "#fff", border: "none", padding: "8px 16px", borderRadius: 6, cursor: "pointer" }}>Add Bio</button>
        </div>
        <div>
          {activeTab === "profile" && (
            <form>
              <label>Username<br /><input type="text" placeholder="New username" style={{ width: "100%", padding: 8, borderRadius: 4, border: "1px solid #393e46", marginBottom: 12 }} /></label><br />
              <label>Avatar<br /><input type="file" accept="image/*" style={{ width: "100%", marginBottom: 12 }} /></label><br />
              <button type="submit" style={{ background: "#9a86f3", color: "#fff", border: "none", padding: "8px 16px", borderRadius: 6, cursor: "pointer" }}>Update Profile</button>
            </form>
          )}
          {activeTab === "password" && (
            <form>
              <label>Current Password<br /><input type="password" placeholder="Current password" style={{ width: "100%", padding: 8, borderRadius: 4, border: "1px solid #393e46", marginBottom: 12 }} /></label><br />
              <label>New Password<br /><input type="password" placeholder="New password" style={{ width: "100%", padding: 8, borderRadius: 4, border: "1px solid #393e46", marginBottom: 12 }} /></label><br />
              <button type="submit" style={{ background: "#9a86f3", color: "#fff", border: "none", padding: "8px 16px", borderRadius: 6, cursor: "pointer" }}>Change Password</button>
            </form>
          )}
          {activeTab === "bio" && (
            <form>
              <label>Bio<br /><textarea placeholder="Write something about yourself..." style={{ width: "100%", padding: 8, borderRadius: 4, border: "1px solid #393e46", minHeight: 60, marginBottom: 12 }} /></label><br />
              <button type="submit" style={{ background: "#9a86f3", color: "#fff", border: "none", padding: "8px 16px", borderRadius: 6, cursor: "pointer" }}>Save Bio</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
