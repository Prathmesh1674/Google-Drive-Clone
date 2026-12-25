
import React, { useState, useEffect } from "react";
import Sidebar from "./Components/Sidebar"
import Header from "./Components/Header";
import FileCard from "./Components/FileCard";
import axios from "axios";

function DriveApp() {
  const [files, setFiles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8080/api/files/list"
      );
      setFiles(res.data);
    } catch (error) {
      console.error("Error fetching files:", error);
    }
  };

  const handleUploadFromSidebar = async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post(
        "http://localhost:8080/api/files/upload",
        formData
      );

      fetchFiles();
    } catch (error) {
      console.error("File upload failed:", error);
    }
  };

  const handleDownload = (id) => {
    window.location.href =
      `http://localhost:8080/api/files/download/${id}`;
  };

  const handleDelete = async (id, fileName) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${fileName}"?`
    );

    if (!confirmed) return;

    try {
      await axios.delete(
        `http://localhost:8080/api/files/delete/${id}`
      );

      fetchFiles();
    } catch (error) {
      console.error("File deletion failed:", error);
    }
  };

  const filteredFiles = files.filter((file) =>
    file.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar onFileSelect={handleUploadFromSidebar} />

      <main className="min-w-0 flex-1">
        <Header onSearch={setSearchTerm} />

        {filteredFiles.length === 0 ? (
          <div className="flex min-h-[75vh] flex-col items-center justify-center gap-3 p-5 text-center text-gray-500">
            <img
              src="/default.svg"
              alt="No files"
              className="w-full max-w-[500px] object-contain"
            />

            <p className="text-base">
              {searchTerm
                ? "No matching files found."
                : "Drag your files and folders here or use the New button to upload."}
            </p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-5 p-5">
            {filteredFiles.map((file) => (
              <FileCard
                key={file.id}
                file={file}
                onDownload={handleDownload}
                onDelete={() => handleDelete(file.id, file.name)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default DriveApp;
