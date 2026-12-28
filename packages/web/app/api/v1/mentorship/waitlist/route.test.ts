import { expect, mock, test } from "bun:test";

let allowed = true;
let rateError = false;
let inserted = 0;
let source = "";
let duplicate = "";
const rpc = mock(async () => ({ data: { allowed, retry_after_seconds: 120 }, error: rateError ? { code: "RPC_UNAVAILABLE" } : null }));

mock.module("@/lib/supabase/admin", () => ({
  hasServiceRole: () => false,
  createAdminClient: () => ({
    rpc,
    from: () => ({
      insert: async (row: { source: string }) => { inserted += 1; source = row.source; return { error: duplicate ? { code: "23505" } : null }; },
      select: () => ({ eq: () => ({ single: async () => ({ data: { source: duplicate }, error: null }) }) }),
      update: (row: { source: string }) => ({ eq: async () => { source = row.source; return { error: null }; } }),
    }),
  }),
}));

const { POST } = await import("./route");

function request(extra = {}) {
  return new Request("http://localhost/api/v1/mentorship/waitlist", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ fullName: "Ana Silva", email: "ana@example.com", acceptedContact: true, ...extra }),
  });
}

test("returns 429 without writing a lead after the shared limit", async () => {
  allowed = false;
  rateError = false;
  inserted = 0;
  const response = await POST(request());
  expect(response.status).toBe(429);
  expect(response.headers.get("Retry-After")).toBe("120");
  expect(inserted).toBe(0);
});

test("accepts a valid lead when the shared limit allows it", async () => {
  allowed = true;
  rateError = false;
  inserted = 0;
  const response = await POST(request());
  expect(response.status).toBe(201);
  expect(inserted).toBe(1);
  expect(rpc).toHaveBeenCalled();
});

test("fails closed if the shared limit cannot be checked", async () => {
  rateError = true;
  inserted = 0;
  expect((await POST(request())).status).toBe(503);
  expect(inserted).toBe(0);
});

test("separa quem veio pelo desafio e junta as listas de quem já estava cadastrado", async () => {
  allowed = true;
  rateError = false;
  duplicate = "";
  expect((await POST(request())).status).toBe(201);
  expect(source).toBe("mentoria");
  await POST(request({ list: "desafio" }));
  expect(source).toBe("desafio");
  duplicate = "mentoria";
  expect((await POST(request({ list: "desafio" }))).status).toBe(200);
  expect(source).toBe("mentoria+desafio");
  duplicate = "";
});
