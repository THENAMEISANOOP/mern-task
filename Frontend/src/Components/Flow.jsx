import { useState } from "react";
import ReactFlow from "reactflow";
import "reactflow/dist/style.css";
import axios from "axios";

const BASE_URL = "https://mern-task-vcax.onrender.com";


function Flow() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const nodes = [
    {
      id: "1",
      position: { x: 50, y: 100 },
      data: {
        label: (
          <div style={cardStyle}>
            <h4>Input</h4>
            <textarea
              placeholder="Type your prompt..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={textareaStyle}
            />
          </div>
        )
      }
    },
    {
      id: "2",
      position: { x: 350, y: 100 },
      data: {
        label: (
          <div style={cardStyle}>
            <h4>Result</h4>
            <div style={outputStyle}>
              {output || "AI response will appear here..."}
            </div>
          </div>
        )
      }
    }
  ];

  const edges = [{ id: "e1-2", source: "1", target: "2" }];

  const runFlow = async () => {
    try {
      const res = await axios.post(`${BASE_URL}/api/ask-ai`, {
        prompt: input
      });
      setOutput(res.data.result);
    } catch (error) {
      alert("Error fetching AI response");
    }
  };

  const saveData = async () => {
    try {
      await axios.post(`${BASE_URL}/api/save`, {
        prompt: input,
        response: output
      });
      alert("Saved successfully");
    } catch {
      alert("Save failed");
    }
  };

  return (
    <div style={containerStyle}>
      <div style={buttonContainer}>
        <button style={runBtn} onClick={runFlow}>
          Run Flow
        </button>
        <button style={saveBtn} onClick={saveData}>
          Save
        </button>
      </div>

      <div style={{ height: "70vh", width: "100%" }}>
        <ReactFlow nodes={nodes} edges={edges} fitView />
      </div>
    </div>
  );
}

/* 🎨 Styles */

const containerStyle = {
  width: "90%",
  margin: "auto",
  marginTop: "20px"
};

const buttonContainer = {
  display: "flex",
  gap: "10px",
  marginBottom: "15px"
};

const runBtn = {
  padding: "10px 20px",
  background: "#4CAF50",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

const saveBtn = {
  padding: "10px 20px",
  background: "#2196F3",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

const cardStyle = {
  background: "#fff",
  padding: "10px",
  borderRadius: "10px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  width: "180px"
};

const textareaStyle = {
  width: "100%",
  height: "80px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  padding: "5px"
};

const outputStyle = {
  minHeight: "80px",
  padding: "5px",
  borderRadius: "6px",
  background: "#f5f5f5",
  border: "1px solid #ddd"
};

export default Flow;