import { createClient } from "redis";

const client = process.env.REDIS_URL
  ? createClient({ url: process.env.REDIS_URL })
  : null;

if (client) {
  client.on("error", (err) => {
    console.error("Redis Client Error:", err.message);
  });
}

async function getClient() {
  if (!client) return null;
  if (!client.isOpen) {
    await client.connect();
  }
  return client;
}

export async function getCache(key) {
  try {
    const redis = await getClient();
    if (!redis) return null;

    const raw = await redis.get(key);
    if (!raw) return null;

    try {
      return JSON.parse(raw);
    } catch {
      return raw;
    }
  } catch (err) {
    console.error("Redis GET error:", err.message);
    return null;
  }
}

export async function setCache(key, value, ttl = 3600) {
  try {
    const redis = await getClient();
    if (!redis) return;

    await redis.set(key, JSON.stringify(value), { EX: ttl });
  } catch (err) {
    console.error("Redis SET error:", err.message);
  }
}
