import React, { useState } from "react";
import { database } from "../firebase/firebaseConfig";
import { ref, push } from "firebase/database";

const UploadFile = () => {
  const [file, setFile] = useState(null);

  const handleUpload = () => {
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = async () => {
      const base64 = reader.result;

      await push(ref(database, "files"), {
        name: file.name,
        type: file.type,
        size: file.size,
        data: base64,
        date: new Date().toLocaleString(),
      });

      alert("File uploaded successfully ✅");
      setFile(null);
    };
  };

  return (
    <div className="upload-container">
      <input
        type="file"
        className="file-input"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button className="upload-btn" onClick={handleUpload}>
        Upload
      </button>
    </div>
  );
};

export default UploadFile;