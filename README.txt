# Edge Rate Limiter — Cloudflare Workers

A serverless rate limiting service deployed on Cloudflare’s global edge network that controls request traffic per client using a sliding window algorithm.

This project demonstrates core **backend, networking, and distributed systems concepts** using edge computing infrastructure.

---

## Why This Project?

Modern internet services must protect APIs and servers from abuse, bots, and traffic spikes. Rate limiting is a fundamental piece of internet infrastructure ("internet plumbing") used by companies like Cloudflare.

This project simulates that system at the edge.

---

## What It Does

- Accepts HTTP requests
- Tracks request frequency per client (IP or identifier)
- Enforces a request limit within a fixed time window
- Returns "HTTP 429 — Too Many Requests" when the limit is exceeded
- Runs at Cloudflare edge locations for low-latency execution

---

## Concepts Demonstrated

- Edge Computing
- Serverless Architecture
- HTTP Protocol & Status Codes
- Traffic Control Systems
- Sliding Window Rate Limiting Algorithm
- Stateless vs Stateful system design tradeoffs

---

## Tech Stack

- Cloudflare Workers (Edge Runtime)
- JavaScript
- HTTP Request Handling

---

## 🧮 How the Rate Limiter Works

1. Each incoming request is associated with a client identifier.
2. Timestamps of recent requests are stored in memory.
3. Requests older than the time window (e.g., 60 seconds) are removed.
4. If the number of remaining requests exceeds the limit:
   - The request is blocked
   - HTTP 429 is returned
5. Otherwise, the request is allowed.