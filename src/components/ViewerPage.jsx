import React, { useState } from "react";
import Fuse from "fuse.js";
import Shelf from "./shelf";
import { buildShelves } from "../services/shelfService";
import { FILE_OPTIONS } from "./LandingPage";

// A simple component to render each search result as a row
function SearchResultRow({ item }) {
  return (
    <div className="flex items-center gap-6 border-b border-gray-300 py-4 hover:bg-yellow-50 transition">
      <img
        src={item.image || "https://via.placeholder.com/80x80?text=No+Image"}
        alt={item.title}
        className="w-20 h-20 object-cover rounded-lg shadow-sm border border-gray-200"
      />
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-lg text-gray-900 truncate">{item.title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
        <p className="text-xs text-gray-500 mt-1">
          <span className="mr-3">Date: {item.date || "N/A"}</span>
          <span>Language: {item.language || "N/A"}</span>
        </p>
        <p className="text-xs text-gray-400 mt-1 truncate">ID: {item.id}</p>
      </div>
    </div>
  );
}

function ViewerPage() {
  const [mode, setMode] = useState("see"); // 'see' or 'search'
  const [file, setFile] = useState(FILE_OPTIONS[0].file);
  const [date, setDate] = useState("");
  const [searchName, setSearchName] = useState("");
  const [data, setData] = useState([]);
  const [shelves, setShelves] = useState([]);
  const [loadingError, setLoadingError] = useState(null);

  const loadData = () => {
    if (mode === "see") {
      if (!date) {
        alert("Please select a date.");
        return;
      }
    } else if (mode === "search") {
      if (!searchName.trim()) {
        alert("Please enter a name to search.");
        return;
      }
    }

    setLoadingError(null);

    fetch(file)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (mode === "see") {
          // Existing "see" logic: join availabilityFeed + contentFeed for tiles
          const offers = json.availabilityFeed?.onDemandOfferings || [];
          const productions = json.contentFeed?.productions || [];

          const mergedItems = offers.map((offer) => {
            const production = productions.find(
              (p) => p.id === offer.production?.id
            );

            return {
              id: offer.id,
              title:
                production?.primaryTitle?.localizedStrings?.[0]?.text ||
                "Untitled",
              image: production?.posterImages?.[0]?.url || "",
              date: offer.availability?.start || "",
              highlight: offer.payStructure === "Subscription",
            };
          });

          const filteredItems = mergedItems.filter((item) =>
            item.date.startsWith(date)
          );

          setData(filteredItems);
          setShelves(buildShelves(filteredItems, date));
        } else {
          // SEARCH mode logic: fuzzy search on contentFeed.productions by primaryTitle.localizedStrings[0].text

          const productions = json.contentFeed?.productions || [];

          // Prepare list for Fuse search with the field for title and also collect other fields for display
          const itemsForSearch = productions.map((prod) => {
            const title =
              prod.primaryTitle?.localizedStrings?.[0]?.text || "Untitled";
            const description =
              prod.primaryDescription?.localizedStrings?.[0]?.text || "No description";
            const date =
              prod.releases?.[0]?.date?.dateTime
                ? new Date(prod.releases[0].date.dateTime).toLocaleDateString()
                : "N/A";
            const image = prod.posterImages?.[0]?.url || "";
            const language =
              prod.originalAudio?.language?.isoCode || "N/A";

            return {
              id: prod.id,
              title,
              description,
              date,
              image,
              language,
            };
          });

          const fuse = new Fuse(itemsForSearch, {
            keys: ["title"],
            threshold: 0.15, // ~85% match
          });

          const results = fuse.search(searchName);
          const matchedItems = results.map((r) => r.item);

          setData(matchedItems);

          // For search results, create a dummy shelf object so we can reuse your shelf rendering area
          setShelves([{ date: "Search Results", entries: matchedItems, dropdownOnly: true }]);
        }
      })
      .catch((err) => {
        console.error(err);
        setData([]);
        setShelves([]);
        setLoadingError("Failed to load data. Please try again.");
      });
  };

  const fileName = FILE_OPTIONS.find((f) => f.file === file)?.name || "Selected";

  return (
    <div className="min-h-screen flex font-nunito">
      {/* Sidebar */}
      <div
        className="w-72 p-6 flex flex-col bg-white text-gray-900 shadow-lg overflow-auto"
        style={{ borderRight: "4px solid #f59e0b" }}
      >
        <h2 className="text-2xl font-bold mb-6 text-yellow-500 border-b-2 border-yellow-500 text-center pb-2">
          Select Partner
        </h2>

        <h3 className="text-xl font-semibold mb-4 text-yellow-600">Select Mode</h3>

        <div className="mb-4 flex flex-col gap-2 text-yellow-600">
          <label className="inline-flex items-center">
            <input
              type="radio"
              name="mode"
              value="search"
              checked={mode === "search"}
              onChange={() => setMode("search")}
              className="mr-2"
            />
            Search
          </label>
          <label className="inline-flex items-center">
            <input
              type="radio"
              name="mode"
              value="see"
              checked={mode === "see"}
              onChange={() => setMode("see")}
              className="mr-2"
            />
            See
          </label>
        </div>

        <label className="font-semibold text-yellow-600" htmlFor="fileSelect">
          Select File:
        </label>
        <select
          id="fileSelect"
          className="p-3 rounded border border-yellow-600 bg-white text-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          value={file}
          onChange={(e) => setFile(e.target.value)}
          autoComplete="off"
        >
          {FILE_OPTIONS.map((option) => (
            <option key={option.file} value={option.file}>
              {option.name}
            </option>
          ))}
        </select>

        {mode === "search" && (
          <>
            <label className="font-semibold text-yellow-600 mt-4" htmlFor="searchName">
              Enter Name:
            </label>
            <input
              id="searchName"
              type="text"
              placeholder="Search by title..."
              className="p-3 rounded border border-yellow-600 bg-white text-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              autoComplete="off"
            />
          </>
        )}

        {mode === "see" && (
          <>
            <label className="font-semibold text-yellow-600 mt-4" htmlFor="dateSelect">
              Select Date:
            </label>
            <input
              type="date"
              id="dateSelect"
              className="p-3 rounded border border-yellow-600 bg-white text-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              autoComplete="off"
            />
          </>
        )}

        <button
          type="button"
          onClick={loadData}
          className="mt-6 bg-transparent border border-yellow-500 text-yellow-600 font-semibold py-3 rounded hover:bg-yellow-50 transition-shadow shadow-md"
        >
          {mode === "search" ? "Search" : "Load"}
        </button>
        {loadingError && (
          <p className="text-red-600 mt-4 text-sm font-semibold">{loadingError}</p>
        )}
      </div>

      {/* Main content */}
      <div className="flex-1 p-8 overflow-auto bg-white">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            {fileName} Content.
            {mode === "see" && <> Date: {date || "N/A"}</>}
            {mode === "search" && <> Search: "{searchName || "N/A"}"</>}
          </h1>
        </div>

        {mode === "search" ? (
          data.length > 0 ? (
            data.map((item) => <SearchResultRow key={item.id} item={item} />)
          ) : (
            <p className="text-gray-900">No results found.</p>
          )
        ) : shelves.length > 0 ? (
          shelves.map((shelf) => <Shelf key={shelf.date} shelf={shelf} />)
        ) : (
          <p className="text-gray-900">No data to display.</p>
        )}
      </div>
    </div>
  );
}

export default ViewerPage;
