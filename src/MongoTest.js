
import { useState, useEffect } from "react";
import { getTestRecords, saveTestRecord } from "./api";

function MongoTest() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [records, setRecords] = useState([]);

  const loadRecords = async () => {
    try {
      const result = await getTestRecords();
      setRecords(result.data);
    } catch (error) {
      console.log("Error loading records:", error.message);
    }
  };

  useEffect(() => {
    loadRecords();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await saveTestRecord(name, message);
      alert("Data saved successfully!");

      setName("");
      setMessage("");

      loadRecords();
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "50px auto",
        padding: "25px",
        border: "1px solid gray",
        borderRadius: "10px"
      }}
    >
      <h1>MongoDB Registration Form</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ width: "100%", padding: "12px", marginBottom: "15px" }}
        />

        <textarea
          placeholder="Enter your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          style={{ width: "100%", padding: "12px", marginBottom: "15px" }}
        />

        <button type="submit">Save Data</button>
      </form>

      <hr />

      <h2>MongoDB Records</h2>

      {records.map((record) => (
        <div key={record._id}>
          <h3>{record.name}</h3>
          <p>{record.message}</p>
        </div>
      ))}
    </div>
  );
}

export default MongoTest;
