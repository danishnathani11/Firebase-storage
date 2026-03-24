import React, { useEffect, useState } from "react";
import { database } from "../firebase/firebaseConfig";
import { ref, onValue } from "firebase/database";

const FileList = () => {
  const [files, setFiles] = useState([]);

  useEffect(() => {
    const filesRef = ref(database, "files");
    onValue(filesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) setFiles(Object.values(data));
    });
  }, []);

  return (
    <div className="file-list">
      {files.map((file, index) => (
        <div className="file-item" key={index}>
          <p>{file.name}</p>
          {file.type.startsWith("image") ? (
            <img src={file.data} alt={file.name} />
          ) : (
            <a href={file.data} target="_blank" rel="noreferrer">
              View File
            </a>
          )}
        </div>
      ))}
    </div>
  );
};

export default FileList;