import React, { useState, useEffect } from "react";
import "./AdminPanel.css";

const API_BASE_URL = "https://flipr-backend-fjq7.onrender.com/";
const ADMIN_PASSWORD = "admin123";

function AdminPanel() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState("add-project");

  /* ---------- LOGIN SCREEN ---------- */
  if (!authenticated) {
    return (
      <div className="admin-page">
        <div className="admin-container">
          <h2 className="admin-title">Admin Login</h2>

          <input
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={() => {
              if (password === ADMIN_PASSWORD) {
                setAuthenticated(true);
              } else {
                alert("Wrong password");
              }
            }}
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  /* ---------- ADMIN PANEL ---------- */
  return (
    <div className="admin-page">
      <div className="admin-container">
        <h1 className="admin-title">Admin Panel</h1>

        <div className="admin-tabs">
          <button
            className={activeTab === "add-project" ? "active" : ""}
            onClick={() => setActiveTab("add-project")}
          >
            Add Project
          </button>

          <button
            className={activeTab === "add-client" ? "active" : ""}
            onClick={() => setActiveTab("add-client")}
          >
            Add Client
          </button>

          <button
            className={activeTab === "contact-submissions" ? "active" : ""}
            onClick={() => setActiveTab("contact-submissions")}
          >
            Contact Submissions
          </button>

          <button
            className={activeTab === "newsletter-emails" ? "active" : ""}
            onClick={() => setActiveTab("newsletter-emails")}
          >
            Newsletter Emails
          </button>
        </div>

        <div className="admin-content">
          {activeTab === "add-project" && <AddProject />}
          {activeTab === "add-client" && <AddClient />}
          {activeTab === "contact-submissions" && <ContactSubmissions />}
          {activeTab === "newsletter-emails" && <NewsletterEmails />}
        </div>
      </div>
    </div>
  );
}

/* ---------------- ADD PROJECT ---------------- */

function AddProject() {
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    description: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await fetch(`${API_BASE_URL}/projects`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      setMessage("✅ Project added successfully");
      setFormData({ name: "", image: "", description: "" });
    } catch {
      setMessage("❌ Failed to add project");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <h2>Add New Project</h2>

      <input
        type="text"
        placeholder="Project Name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        required
      />

      <input
        type="url"
        placeholder="Image URL"
        value={formData.image}
        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
        required
      />

      <textarea
        placeholder="Project Description"
        rows="4"
        value={formData.description}
        onChange={(e) =>
          setFormData({ ...formData, description: e.target.value })
        }
        required
      />

      <button disabled={loading}>
        {loading ? "Adding..." : "Add Project"}
      </button>

      {message && <p className="form-message">{message}</p>}
    </form>
  );
}

/* ---------------- ADD CLIENT ---------------- */

function AddClient() {
  const [formData, setFormData] = useState({
    name: "",
    designation: "",
    image: "",
    description: "",
  });
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`${API_BASE_URL}/clients`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      setMessage("✅ Client added successfully");
      setFormData({
        name: "",
        designation: "",
        image: "",
        description: "",
      });
    } catch {
      setMessage("❌ Failed to add client");
    }
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <h2>Add New Client</h2>

      <input
        type="text"
        placeholder="Client Name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        required
      />

      <input
        type="text"
        placeholder="Designation"
        value={formData.designation}
        onChange={(e) =>
          setFormData({ ...formData, designation: e.target.value })
        }
        required
      />

      <input
        type="url"
        placeholder="Image URL"
        value={formData.image}
        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
        required
      />

      <textarea
        placeholder="Client Description"
        rows="4"
        value={formData.description}
        onChange={(e) =>
          setFormData({ ...formData, description: e.target.value })
        }
        required
      />

      <button>Add Client</button>

      {message && <p className="form-message">{message}</p>}
    </form>
  );
}

/* ---------------- CONTACT ---------------- */

function ContactSubmissions() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/contact`)
      .then((res) => res.json())
      .then((res) => setData(res.data || res));
  }, []);

  return (
    <div className="admin-table">
      <h2>Contact Submissions</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>City</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d._id}>
              <td>{d.fullName}</td>
              <td>{d.email}</td>
              <td>{d.mobile}</td>
              <td>{d.city}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------- NEWSLETTER ---------------- */

function NewsletterEmails() {
  const [emails, setEmails] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/newsletter`)
      .then((res) => res.json())
      .then((res) => setEmails(res.data || res));
  }, []);

  return (
    <div className="admin-table">
      <h2>Newsletter Subscribers</h2>

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {emails.map((e, i) => (
            <tr key={e._id}>
              <td>{i + 1}</td>
              <td>{e.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminPanel;
