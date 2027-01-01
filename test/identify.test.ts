import { afterEach, expect, it, vi } from "vitest";
import pkg from "../package.json";
import { signIn } from "../src/index";
import { verifySessionCookie } from "../src/server/index";

const made = vi.hoisted(() => [] as unknown[][]);
vi.mock("@useauthio/node", () => ({
  JwtVerifier: class {
    constructor(...args: unknown[]) {
      made.push(args);
    }
    verify = async () => ({ sub: "user_1" });
  },
}));
afterEach(() => vi.unstubAllGlobals());

const HOST = "https://identity.authio.com";

it("checks sessions against the identity host by default", async () => {
  await verifySessionCookie("t", { projectId: "proj_1" });
  expect(made.at(-1)).toEqual([HOST, HOST, "authio", "proj_1", undefined, `svelte/${pkg.version}`]);
});

it("treats the old default address as the identity host", async () => {
  await verifySessionCookie("t", { apiUrl: "https://api.authio.com/", projectId: "proj_1" });
  expect(made.at(-1)?.slice(0, 4)).toEqual([HOST, HOST, "authio", "proj_1"]);
});

it("keeps one verifier per project", async () => {
  await verifySessionCookie("t", { projectId: "proj_a" });
  await verifySessionCookie("t", { projectId: "proj_b" });
  expect(made.slice(-2).map((a) => a[3])).toEqual(["proj_a", "proj_b"]);
});

it("identifies itself when starting a sign-in", async () => {
  const fetch = vi.fn(async (_url: string, _init: RequestInit) => new Response("{}"));
  vi.stubGlobal("fetch", fetch);
  await signIn({ email: "a@example.test", projectId: "proj_1", redirectUri: "https://app.example.test" });
  expect(fetch.mock.lastCall?.[1].headers).toMatchObject({
    "X-Authio-SDK": `svelte/${pkg.version}`,
    "X-Authio-Project": "proj_1",
  });
});
