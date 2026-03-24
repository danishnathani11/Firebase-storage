// App.jsx
import React from "react";
import UploadFile from "./components/UploadFile";
import FileList from "./components/FileList";
import "./index.css"; 


function App() {
  return (
    <div>
      <h1>Firebase File Upload App</h1>
      <UploadFile />
      <FileList />
    </div>
  );
}

export default App;