

// // style={{ width: "200px", height: "240px", objectFit: "cover" }}

// import React from "react";

// const fallbackImage = "https://via.placeholder.com/150";

// function ShelfItem({ item }) {
//   return (
//     <div
//       className="w-[180px] h-[80px] rounded-xl shadow-md overflow-hidden relative cursor-pointer transform transition duration-300 hover:scale-110 hover:shadow-xl"
//       style={item.highlight ? { border: "2px solid #facc15" } : {}}
//     >
//       <img
//         src={item.image || fallbackImage}
//         alt={item.title}
//         className="w-full h-full object-cover"
//         style={{ width: "200px", height: "240px", objectFit: "cover" }}
//         onError={(e) => (e.target.src = fallbackImage)}
//       />
//       {/* Liquid glass style without gradient */}
//       <div
//         className="
//           absolute bottom-0 w-full h-10
//           bg-white/20
//           backdrop-blur-lg
//           border-t border-white/30
//           rounded-b-xl
//           flex items-center px-3
//           shadow-md
//         "
//       >
//         <h3 className="text-white text-sm font-semibold font-nunito truncate w-full">
//           {item.title}
//         </h3>
//       </div>
//     </div>
//   );
// }

// export default ShelfItem;


// import React from "react";

// const fallbackImage = "https://via.placeholder.com/180x80?text=No+Image";

// function ShelfItem({ item }) {
//   return (
//     <div
//       className="w-[180px] h-[80px] rounded-xl shadow-md overflow-hidden relative cursor-pointer transform transition duration-300 hover:scale-110 hover:shadow-xl"
//       style={item.highlight ? { border: "2px solid #facc15" } : {}}
//     >
//       <img
//         src={item.image || fallbackImage}
//         alt={item.title}
//         className="w-full h-full object-cover"
//         style={{ width: "200px", height: "240px", objectFit: "cover" }}
//         onError={(e) => (e.target.src = fallbackImage)}
//       />
//       {/* Liquid glass style without gradient */}
//       <div
//         className="
//           absolute bottom-0 w-full h-10
//           bg-white/20
//           backdrop-blur-lg
//           border-t border-white/30
//           rounded-b-xl
//           flex items-center px-3
//           shadow-md
//         "
//       >
//         <h3 className="text-white text-sm font-semibold font-nunito truncate w-full">
//           {item.title}
//         </h3>
//       </div>
//     </div>
//   );
// }

// export default ShelfItem;



import React from "react";

const fallbackImage = "https://via.placeholder.com/180x80?text=No+Image";

function ShelfItem({ item }) {
  return (
    <div
      className="w-[180px] h-[80px] rounded-xl shadow-md overflow-hidden relative cursor-pointer transform transition duration-300 hover:scale-110 hover:shadow-xl"
      style={item.highlight ? { border: "2px solid #facc15" } : {}}
    >
      <img
        src={item.image || fallbackImage}
        alt={item.title}
        className="w-full h-full object-cover"
        style={{ width: "200px", height: "240px", objectFit: "cover" }}
        onError={(e) => (e.target.src = fallbackImage)}
      />
      <div
        className="
          absolute bottom-0 w-full h-10
          bg-black/50
          backdrop-blur-sm
          rounded-b-xl
          flex items-center px-3
          shadow-md
        "
      >
        <h3 className="text-white text-sm font-semibold font-nunito truncate w-full">
          {item.title}
        </h3>
      </div>
    </div>
  );
}

export default ShelfItem;


