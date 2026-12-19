import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("dashboard");
  const [file, setFile] = useState(null);
  const [documents, setDocuments] = useState([]);
  useEffect(() => {
  fetch("http://localhost:5000/api/documents")
    .then(res => res.json())
    .then(data => setDocuments(data))
    .catch(error => console.log(error));
}, []);

  const upload = async () => {
    if (!file) {
      alert("Select a document first");
      return;
    }

    const formData = new FormData();
    formData.append("document", file);

    try {
      const response = await fetch(
        "http://localhost:5000/api/documents/upload",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setDocuments([...documents, data.document]);

      setFile(null);
      alert("Document uploaded successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  const updateStatus = async (id, status) => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/documents/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ status })
      }
    );

    const updatedDocument = await response.json();

    if (!response.ok) {
      throw new Error(updatedDocument.message);
    }

    setDocuments(documents.map(doc =>
      doc._id === id ? updatedDocument : doc
    ));

    alert("Status updated!");
  } catch (error) {
    alert(error.message);
  }
};

  return (
    <div className="app">
      <h1>VeriDocs</h1>
      <h3>Document Verification System</h3>

      <button onClick={() => setPage("dashboard")}>Home</button>
      <button onClick={() => setPage("upload")}>Upload</button>
      <button onClick={() => setPage("status")}>My Documents</button>
      <button onClick={() => setPage("admin")}>Admin Panel</button>

      {page === "dashboard" && <h2>Welcome to Dashboard</h2>}

      {page === "upload" && <>
        <h2>Upload Document</h2>
        <input
          type="file"
          onChange={e => setFile(e.target.files[0])}
        />
        <button onClick={upload}>Submit</button>
      </>}

      {page === "status" && <>
  <h2>My Documents</h2>
  {documents.map((doc) =>
    <p key={doc._id}>
      {doc.fileName} - {doc.status}
    </p>
  )}
  {documents.length === 0 && <p>No documents found</p>}
</>}

      {page === "admin" && <>
        <h2>Admin Verification</h2>
        {documents.map((doc, i) => (
          <div key={i}>
            <p>{doc.fileName} - {doc.status}</p>
            <button onClick={() => updateStatus(doc._id, "Approved")}>Approve</button>
            <button onClick={() => updateStatus(doc._id, "Rejected")}>Reject</button>
          </div>
        ))}
      </>}
    </div>
  );
}

export default App;
