
import { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("dashboard");
  const [file, setFile] = useState(null);
  const [documents, setDocuments] = useState([]);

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

      setDocuments([...documents, {
        name: data.document.fileName,
        status: data.document.status
      }]);

      setFile(null);
      alert("Document uploaded successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  const updateStatus = (index, status) => {
    setDocuments(documents.map((doc, i) =>
      i === index ? { ...doc, status } : doc
    ));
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
        {documents.map((doc, i) =>
          <p key={i}>{doc.name} - {doc.status}</p>
        )}
        {documents.length === 0 && <p>No documents found</p>}
      </>}

      {page === "admin" && <>
        <h2>Admin Verification</h2>
        {documents.map((doc, i) => (
          <div key={i}>
            <p>{doc.name} - {doc.status}</p>
            <button onClick={() => updateStatus(i, "Approved")}>Approve</button>
            <button onClick={() => updateStatus(i, "Rejected")}>Reject</button>
          </div>
        ))}
      </>}
    </div>
  );
}

export default App;
