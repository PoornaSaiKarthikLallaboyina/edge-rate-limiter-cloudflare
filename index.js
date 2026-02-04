export default {
  async fetch(request) {
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const now = Date.now();

    if (!globalThis.rateMap) globalThis.rateMap = new Map();

    let timestamps = globalThis.rateMap.get(ip) || [];

    // Keep only requests in last 60 seconds
    timestamps = timestamps.filter(t => now - t < 60000);
    timestamps.push(now);

    globalThis.rateMap.set(ip, timestamps);

    if (timestamps.length > 60) {
      return new Response("Too Many Requests", { status: 429 });
    }

    return new Response("Request Allowed", { status: 200 });
  }
};

