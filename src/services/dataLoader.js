export async function loadFile(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Network response was not ok");
  const contentType = response.headers.get("content-type");
  if (contentType.includes("application/json")) {
    return await response.json();
  } else if (contentType.includes("text/xml") || contentType.includes("application/xml")) {
    const text = await response.text();
    return text;
  } else {
    throw new Error("Unsupported file format");
  }
}