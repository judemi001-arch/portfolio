import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { jsonDocMock, resetStore } from "./json-doc-store";

vi.mock("@/lib/json-doc", () => jsonDocMock);

import {
  expectedToken,
  hasStoredPassword,
  setPassword,
  verifyPassword,
} from "@/lib/admin-credentials";

describe("admin credentials", () => {
  beforeEach(() => resetStore());

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("verifies against ADMIN_PASSWORD when nothing is stored", async () => {
    vi.stubEnv("ADMIN_PASSWORD", "correct-horse-battery");
    expect(await verifyPassword("correct-horse-battery")).toBe(true);
    expect(await verifyPassword("wrong")).toBe(false);
    expect(await hasStoredPassword()).toBe(false);
  });

  it("locks when neither a stored password nor the env var exists", async () => {
    vi.stubEnv("ADMIN_PASSWORD", "");
    expect(await verifyPassword("anything")).toBe(false);
    expect(await expectedToken()).toBeNull();
  });

  it("keeps the session token derived from the stored hash, not the password", async () => {
    vi.stubEnv("ADMIN_PASSWORD", "env-password-value");
    const envToken = await expectedToken();

    await setPassword("a-brand-new-password");
    expect(await hasStoredPassword()).toBe(true);

    // The stored override wins over the env password.
    expect(await verifyPassword("a-brand-new-password")).toBe(true);
    expect(await verifyPassword("env-password-value")).toBe(false);

    // Changing the password invalidates the previous session token.
    const nextToken = await expectedToken();
    expect(nextToken).not.toBe(envToken);
    expect(nextToken).toMatch(/^[0-9a-f]{64}$/);
  });
});
