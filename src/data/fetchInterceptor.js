import { spacexFallbackData } from "./spacexFallbackData"

// Global fetch interceptor for SpaceX APIs to gracefully fall back on failure.
const originalFetch = window.fetch;

window.fetch = async function (input, init) {
  const url = typeof input === "string" ? input : input.url;

  // We only intercept api.spacexdata.com calls
  if (url && url.includes("api.spacexdata.com")) {
    try {
      const response = await originalFetch(input, init);
      if (response.ok) {
        // Successful response! Return it normally.
        return response;
      }
      // If we got an error status (like 525, 500, 404, etc), throw to trigger fallback
      throw new Error(`HTTP Error Status ${response.status}`);
    } catch (error) {
      console.warn(`SpaceX API call to ${url} failed (${error.message}). Falling back to custom mock data.`);

      // Extract endpoint and optional ID from the URL
      // Examples:
      // https://api.spacexdata.com/v4/company
      // https://api.spacexdata.com/v4/capsules
      // https://api.spacexdata.com/v4/capsules/5e9e2c5c56113885b5b5c77a
      const parts = url.split("/");
      // The last part or second to last part will tell us the endpoint
      // E.g., .../v4/company -> ['company']
      // E.g., .../v4/capsules/123 -> ['capsules', '123']
      let endpoint = "";
      let id = "";

      const vIndex = parts.findIndex(p => p.startsWith("v") && !isNaN(p.slice(1)));
      if (vIndex !== -1 && vIndex < parts.length - 1) {
        endpoint = parts[vIndex + 1];
        if (vIndex + 2 < parts.length) {
          id = parts[vIndex + 2];
        }
      } else {
        // Fallback url parsing if format is different
        endpoint = parts[parts.length - 1];
      }

      // Resolve mock data
      let data = spacexFallbackData[endpoint];

      // Handle specific single item requests if there is an ID
      if (id && Array.isArray(data)) {
        const found = data.find(item => item.id === id);
        data = found || data[0]; // Fallback to first item if not found
      }

      // If data is not found (e.g. invalid endpoint), fallback to an empty object or array based on common sense
      if (!data) {
        data = {};
      }

      // Return a simulated fetch Response object
      return {
        ok: true,
        status: 200,
        statusText: "OK",
        headers: new Headers({ "content-type": "application/json" }),
        json: async () => JSON.parse(JSON.stringify(data)),
        text: async () => JSON.stringify(data),
      };
    }
  }

  // Fallback for all other fetch requests
  return originalFetch(input, init);
};
