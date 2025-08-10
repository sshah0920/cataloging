// import React from "react";
// import ShelfItem from "./ShelfItem";

// export default function Shelf({ shelves }) {
//   const safeShelves = shelves || [];

//   if (safeShelves.length === 0)
//     return (
//       <div className="text-gray-900 p-4 text-center text-lg">
//         No data to display for selected date.
//       </div>
//     );

//   return (
//     <div className="space-y-10 p-4">
//       {safeShelves.map(({ date, entries, dropdownOnly }) => (
//         <div key={date} className="text-gray-900">
//           <div className="text-xl font-semibold mb-4 select-none">{date}</div>

//           {!dropdownOnly && (
//             <div className="flex flex-wrap gap-4">
//               {entries.map((item) => (
//                 <ShelfItem key={item.id || item.title} item={item} />
//               ))}
//             </div>
//           )}

//           {dropdownOnly && (
//             <ul className="list-disc pl-5 space-y-1 max-w-md text-yellow-700">
//               {entries.map((item) => (
//                 <li key={item.id || item.title} className="truncate">
//                   {item.title}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }

import React from "react";
import ShelfItem from "./ShelfItem";

export default function Shelf({ shelf }) {
  if (!shelf || !shelf.entries || shelf.entries.length === 0) {
    return (
      <div className="text-gray-900 p-4 text-center">No data to display for selected date.</div>
    );
  }

  const { date, entries, dropdownOnly } = shelf;

  return (
    <div className="space-y-10 p-4 text-gray-900">
      <div className="text-xl font-semibold mb-4 select-none">{date}</div>

      {!dropdownOnly && (
        <div className="flex flex-wrap gap-4">
          {entries.map((item) => (
            <ShelfItem key={item.id || item.title} item={item} />
          ))}
        </div>
      )}

      {dropdownOnly && (
        <ul className="list-disc pl-5 space-y-1 max-w-md text-yellow-700">
          {entries.map((item) => (
            <li key={item.id || item.title} className="truncate">
              {item.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


