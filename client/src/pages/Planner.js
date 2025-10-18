// client/src/pages/Planner.js
import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import "../styles/Planner.css";

const Planner = () => {
  const { currentUser } = useAuth();
  const [plans, setPlans] = useState([]);
  const [form, setForm] = useState({
    plan_name: "",
    start_date: "",
    end_date: "",
  });
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Format dates for input (supports ISO timestamp or YYYY-MM-DD already)
  const formatDateInput = (value) => {
    if (!value) return "";
    // If already YYYY-MM-DD return
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
    const d = new Date(value);
    if (isNaN(d)) return value;
    return d.toISOString().slice(0, 10);
  };

  // Fetch plans
  const fetchPlans = useCallback(async () => {
    if (!currentUser?.uid) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:5000/api/mealplans/user/${currentUser.uid}`
      );
      setPlans(res.data || []);
    } catch (err) {
      console.error("Error fetching plans:", err);
      setError("Failed to load meal plans.");
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchPlans();
  }, [fetchPlans]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!currentUser) {
      setError("You must be logged in to add a meal plan.");
      setLoading(false);
      return;
    }

    if (!form.plan_name || !form.start_date || !form.end_date) {
      setError("All fields are required.");
      setLoading(false);
      return;
    }

    try {
      const payload = {
        plan_name: form.plan_name,
        start_date: form.start_date,
        end_date: form.end_date,
        firebase_uid: currentUser.uid,
      };

      if (editId) {
        await axios.put(`http://localhost:5000/api/mealplans/${editId}`, payload);
        setEditId(null);
      } else {
        await axios.post("http://localhost:5000/api/mealplans", payload);
      }

      setForm({ plan_name: "", start_date: "", end_date: "" });
      await fetchPlans();
    } catch (err) {
      console.error("Error submitting plan:", err);
      // If server provided message show it, otherwise generic
      const msg = err?.response?.data?.error || "Failed to save meal plan.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this plan?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/mealplans/${id}`);
      fetchPlans();
    } catch (err) {
      console.error("Error deleting plan:", err);
      setError("Failed to delete plan.");
    }
  };

  const handleEdit = (plan) => {
    setForm({
      plan_name: plan.plan_name,
      start_date: formatDateInput(plan.start_date),
      end_date: formatDateInput(plan.end_date),
    });
    setEditId(plan.plan_id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditId(null);
    setForm({ plan_name: "", start_date: "", end_date: "" });
  };

  return (
    <div className="planner">
      <h2 className="planner-title">Meal Planner</h2>
      {error && <div className="error-message">{error}</div>}

      <form className="planner-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="plan_name"
          placeholder="Plan Name"
          value={form.plan_name}
          onChange={handleChange}
          required
        />
        <label>Start Date</label>
        <input
          type="date"
          name="start_date"
          value={form.start_date}
          onChange={handleChange}
          required
        />
        <label>End Date</label>
        <input
          type="date"
          name="end_date"
          value={form.end_date}
          onChange={handleChange}
          required
        />
        <div style={{ display: "flex", gap: 8 }}>
          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : editId ? "Update Meal Plan" : "Add Meal Plan"}
          </button>
          {editId && (
            <button type="button" onClick={cancelEdit} style={{ background: "#b14737ff" }}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="plans-list">
        {loading ? (
          <p>Loading plans...</p>
        ) : plans.length === 0 ? (
          <p>No meal plans yet. Add one above!</p>
        ) : (
          plans.map((plan) => (
            <div key={plan.plan_id} className="plan-card">
              <h3>{plan.plan_name}</h3>
              <p>
                <strong>Start:</strong>{" "}
                {new Date(plan.start_date).toLocaleDateString()}
              </p>
              <p>
                <strong>End:</strong>{" "}
                {new Date(plan.end_date).toLocaleDateString()}
              </p>
              <div>
                <button onClick={() => handleEdit(plan)} className="update-btn">Edit</button>
                <button onClick={() => handleDelete(plan.plan_id)} className="delete-btn">Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Planner;
