import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import app from "../../server.js";
import * as cache from "../services/cache.js";
import * as github from "../services/github.js";
import * as ai from "../services/ai.js";

vi.mock("../services/cache.js");
vi.mock("../services/github.js");
vi.mock("../services/ai.js");

describe("POST /api/analyze", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns 400 when github_username is missing", async () => {
    const res = await request(app).post("/api/analyze").send({});
    expect(res.status).toBe(400);
  });

  it("returns cached payload with cached: true on a cache hit", async () => {
    const fakePayload = {
      profile: { login: "octocat" },
      repos: [],
      analysis: { strengths: [], weaknesses: [], skill_summary: [], recommended_roles: [] },
    };

    vi.mocked(cache.getCache).mockResolvedValueOnce(fakePayload);

    const res = await request(app)
      .post("/api/analyze")
      .send({ github_username: "Octocat" });

    expect(res.status).toBe(200);
    expect(res.body.cached).toBe(true);
    expect(github.fetchGitHubProfile).not.toHaveBeenCalled();
    expect(ai.analyzeProfile).not.toHaveBeenCalled();
  });

  it("fetches GitHub + AI and caches result on a cache miss", async () => {
    vi.mocked(cache.getCache).mockResolvedValueOnce(null);
    vi.mocked(github.fetchGitHubProfile).mockResolvedValueOnce({
      user: { login: "octocat" },
      repos: [],
    });
    vi.mocked(ai.analyzeProfile).mockResolvedValueOnce({
      strengths: ["Clean code"],
      weaknesses: [],
      skill_summary: ["JavaScript"],
      recommended_roles: ["Full-Stack Engineer"],
    });

    const res = await request(app)
      .post("/api/analyze")
      .send({ github_username: "octocat" });

    expect(res.status).toBe(200);
    expect(res.body.cached).toBe(false);
    expect(cache.setCache).toHaveBeenCalledOnce();
  });
});
