
//This File keeps your file icons, file size, download and delete functionality

import React from "react";

const FileCard = ({ file, onDownload, onDelete }) => {
  const getFileIcon = (fileName) => {
    const ext = fileName.split(".").pop().toLowerCase();

    if (ext === "pdf")
      return "https://cdn-icons-png.flaticon.com/512/337/337946.png";

    if (["doc", "docx"].includes(ext))
      return "https://cdn-icons-png.flaticon.com/512/337/337932.png";

    if (["xls", "xlsx"].includes(ext))
      return "https://cdn-icons-png.flaticon.com/512/337/337959.png";

    if (["ppt", "pptx"].includes(ext))
      return "https://cdn-icons-png.flaticon.com/512/337/337948.png";

    if (["jpg", "jpeg", "png", "gif"].includes(ext))
      return "https://cdn-icons-png.flaticon.com/512/337/337940.png";

    if (["mp3", "wav"].includes(ext))
      return "https://cdn-icons-png.flaticon.com/512/337/337953.png";

    if (["txt", "log", "md"].includes(ext))
      return "https://cdn-icons-png.flaticon.com/512/337/337956.png";

    return "https://cdn-icons-png.flaticon.com/512/337/337947.png";
  };

  return (
    <div
      onClick={() => onDownload(file.id)}
      className="w-[150px] cursor-pointer rounded-xl bg-white p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <img
        src={getFileIcon(file.name)}
        alt="File icon"
        className="mx-auto mb-3 h-[50px] w-[50px] object-contain"
      />

      <p className="truncate text-sm font-medium text-gray-800">
        {file.name}
      </p>

      <p className="mt-1 text-xs text-gray-500">
        {(file.size / 1024).toFixed(2)} KB
      </p>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        className="mt-3 rounded-md bg-red-500 px-3 py-1 text-white transition hover:bg-red-700"
      >
        🗑️
      </button>
    </div>
  );
};

export default FileCard;
