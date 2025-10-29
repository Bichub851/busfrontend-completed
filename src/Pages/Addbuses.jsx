import React, { useState, useEffect } from "react";
import { addResumeAPI } from "../service/allAPI";

const AddBuses = () => {
  const [formData, setFormData] = useState({
    name: "",
    busNumber: "",
    phone: "",
    email: "",
    locationfrom: "",
    locationto: "",
    startTime: "",
    endTime: "",
  });

  console.log(formData);
  

  const [buses, setBuses] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  //add details api call
  const handleadddetails = async ()=>{
    const {name,busNumber,phone,email,locationfrom,locationto, startTime, endTime} = formData
    if (name && busNumber && phone && email && locationfrom && locationto && startTime && endTime){
     const result = await addResumeAPI(formData)
     console.log(result);
     
    }else{
      alert("error")
    }
  } 

  // Load buses from localStorage
  useEffect(() => {
    const storedBuses = JSON.parse(localStorage.getItem("buses")) || [];
    setBuses(storedBuses);
  }, []);

  // Save buses to localStorage whenever buses array changes
  useEffect(() => {
    localStorage.setItem("buses", JSON.stringify(buses));
  }, [buses]);

  // Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle submit (add or edit)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editIndex !== null) {
      const updated = [...buses];
      updated[editIndex] = formData;
      setBuses(updated);
      console.log(" Bus Updated:", formData);
      setEditIndex(null);
    } else {
      setBuses([...buses, formData]);
      console.log(" New Bus Added:", formData);
    }

    // Clear form
    setFormData({
      name: "",
      busNumber: "",
      phone: "",
      email: "",
      locationfrom: "",
      locationto: "",
      startTime: "",
      endTime: "",
    });
  };

  // Delete a bus
  const handleDelete = (index) => {
    const filtered = buses.filter((_, i) => i !== index);
    setBuses(filtered);
  };

  // Edit a bus
  const handleEdit = (index) => {
    setFormData(buses[index]);
    setEditIndex(index);
  };

  return (
    <div style={{ maxWidth: "950px", margin: "40px auto", fontFamily: "Poppins, sans-serif" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#0d6efd" }}>🚌 Add Buses</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gap: "15px",
          marginBottom: "30px",
          gridTemplateColumns: "1fr 1fr",
        }}
      >
        {/* Basic details */}
        <input type="text" name="name" placeholder="Bus Name" value={formData.name} onChange={handleChange} required style={inputStyle} />
        <input type="text" name="busNumber" placeholder="Bus Number" value={formData.busNumber} onChange={handleChange} required style={inputStyle} />
        <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required style={inputStyle} />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required style={inputStyle} />
        <input type="text" name="locationfrom" placeholder="Bus From" value={formData.locationfrom} onChange={handleChange} required style={inputStyle} />
        <input type="text" name="locationto" placeholder="Bus To" value={formData.locationto} onChange={handleChange} required style={inputStyle} />

        {/* Styled time inputs */}
        <div style={timeBox}>
          <label style={labelStyle}>🕓 Start Time</label>
          <input type="time" name="startTime" value={formData.startTime} onChange={handleChange} required style={timeInputStyle} />
        </div>

        <div style={timeBox}>
          <label style={labelStyle}>🕒 End Time</label>
          <input type="time" name="endTime" value={formData.endTime} onChange={handleChange} required style={timeInputStyle} />
        </div>

        {/* Submit Button */}
        <button onClick={handleadddetails}
          type="submit"
          style={{
            gridColumn: "span 2",
            padding: "12px",
            backgroundColor: editIndex !== null ? "#ffc107" : "#0d6efd",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "600",
          }}
        >
          {editIndex !== null ? "Update Bus" : "Add Bus"}
        </button>
      </form>

      {/* Bus Table */}
      {buses.length > 0 && (
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", borderRadius: "8px", overflow: "hidden" }}>
          <thead>
            <tr style={{ backgroundColor: "#f8f9fa", color: "#333" }}>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Bus No.</th>
              <th style={thStyle}>Phone</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>From</th>
              <th style={thStyle}>To</th>
              <th style={thStyle}>Start</th>
              <th style={thStyle}>End</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {buses.map((bus, index) => (
              <tr key={index}>
                <td style={tdStyle}>{bus.name}</td>
                <td style={tdStyle}>{bus.busNumber}</td>
                <td style={tdStyle}>{bus.phone}</td>
                <td style={tdStyle}>{bus.email}</td>
                <td style={tdStyle}>{bus.locationfrom}</td>
                <td style={tdStyle}>{bus.locationto}</td>
                <td style={tdStyle}>{bus.startTime}</td>
                <td style={tdStyle}>{bus.endTime}</td>
                <td style={tdStyle}>
                  <button
                    onClick={() => handleEdit(index)}
                    style={editBtn}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    style={deleteBtn}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

// 🔹 Styles
const inputStyle = {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "15px",
  outline: "none",
};

const timeInputStyle = {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #007bff",
  width: "100%",
  fontSize: "15px",
  outline: "none",
  backgroundColor: "#eaf3ff",
};

const timeBox = {
  display: "flex",
  flexDirection: "column",
};

const labelStyle = {
  fontSize: "14px",
  color: "#007bff",
  marginBottom: "5px",
  fontWeight: "600",
};

const thStyle = {
  padding: "10px",
  border: "1px solid #ccc",
};

const tdStyle = {
  padding: "10px",
  border: "1px solid #ddd",
};

const editBtn = {
  marginRight: "8px",
  padding: "6px 12px",
  backgroundColor: "#ffc107",
  border: "none",
  borderRadius: "6px",
  color: "#000",
  fontWeight: "600",
  cursor: "pointer",
};

const deleteBtn = {
  padding: "6px 12px",
  backgroundColor: "#dc3545",
  border: "none",
  borderRadius: "6px",
  color: "#fff",
  fontWeight: "600",
  cursor: "pointer",
};

export default AddBuses;
