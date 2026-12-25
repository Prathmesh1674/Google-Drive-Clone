
import React, { useRef } from "react";

function Sidebar({ onFileSelect }) {
  const hiddenFileInput = useRef(null);

  const handleClick = () => {
    hiddenFileInput.current.click();
  };

  const handleChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      onFileSelect(file);
    }

    // Allow selecting the same file again.
    event.target.value = "";
  };

  const menuItems = [
    "🏠 Home",
    "📁 My Drive",
    "💻 Computers",
    "👥 Shared with me",
    "🕒 Recent",
    "⭐ Starred",
    "🗑️ Trash",
    "☁️ Storage",
  ];

  return (
    <aside className="min-h-screen w-64 shrink-0 bg-gray-100 p-5 shadow-sm">
      <button
        onClick={handleClick}
        className="mx-auto my-5 flex items-center gap-2 rounded-full bg-blue-600 px-8 py-3 font-medium text-white shadow-md transition hover:scale-105 hover:bg-blue-700 hover:shadow-lg"
      >
        <img
          src="https://cdn-icons-png.flaticon.com/512/992/992651.png"
          alt=""
          className="h-5 w-5"
        />
        New
      </button>

      <input
        type="file"
        ref={hiddenFileInput}
        onChange={handleChange}
        className="hidden"
      />

      <ul className="space-y-1">
        {menuItems.map((item) => (
          <li
            key={item}
            className="cursor-pointer rounded-lg px-4 py-3 text-gray-700 transition hover:bg-blue-100 hover:text-blue-600"
          >
            {item}
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
