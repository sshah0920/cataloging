export function buildShelves(items, selectedDate) {
  if (!items || items.length === 0 || !selectedDate) return [];

  // Normalize selectedDate: e.g., "2025-06-27"
  const selected = selectedDate;

  // Filter items whose date matches selectedDate (date part only)
  const filteredItems = items.filter((item) => {
    if (!item.date) return false;
    const itemDate = item.date.split("T")[0];
    return itemDate === selected;
  });

  if (filteredItems.length === 0) return [];

  return [
    {
      date: selected,
      entries: filteredItems,
      dropdownOnly: false,
    },
  ];
}
