import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export const FILE_OPTIONS = [
  { name: "Vizio Sports Feed", file: "/data/VizioFeedSports.json" },
  { name: "Vizio Feed", file: "/data/viziofeed.json" },
];

function LandingPage() {
  const [selectedFile, setSelectedFile] = useState(FILE_OPTIONS[0].file);
  const [selectedDate, setSelectedDate] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedDate) {
      alert("Please select a date.");
      return;
    }
    navigate(`/view?file=${encodeURIComponent(selectedFile)}&date=${encodeURIComponent(selectedDate)}`);
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.value);
    console.log("Selected file:", e.target.value);
  };

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
    console.log("Selected date:", e.target.value);
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6"
      style={{
        background: "linear-gradient(135deg, #FFDEE9 0%, #B5FFFC 100%)",
      }}
    >
      <h1 className="text-4xl font-bold mb-8 font-nunito text-gray-900 drop-shadow-md">
        Cataloging App
      </h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full max-w-md bg-white bg-opacity-80 rounded-lg p-8 shadow-lg">
        <label className="font-semibold text-gray-800" htmlFor="fileSelect">
          Select File:
        </label>
        <select
          id="fileSelect"
          className="p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          value={selectedFile}
          onChange={handleFileChange}
          autoComplete="off"
        >
          {FILE_OPTIONS.map((option) => (
            <option key={option.file} value={option.file}>
              {option.name}
            </option>
          ))}
        </select>

        <label className="font-semibold text-gray-800" htmlFor="dateSelect">
          Select Date:
        </label>
        <input
          type="date"
          id="dateSelect"
          className="p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          value={selectedDate}
          onChange={handleDateChange}
          autoComplete="off"
        />

        <button
          type="submit"
          className="mt-6 bg-yellow-400 text-gray-900 font-semibold py-3 rounded hover:bg-yellow-500 transition-shadow shadow-md"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default LandingPage;
