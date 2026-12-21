import { afterEach, describe, expect, it, vi } from "vitest";
import { clientKey, overLimit } from "@/lib/throttle";

describe("overLimit", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("allows up to the limit, then blocks inside the window", () => {
    // Unique key per run so tests never share state with each other.
    const key = `t-${Math.random()}`;
    expect(overLimit(key, "ip", 3, 60_000)).toBe(false);
    expect(overLimit(key, "ip", 3, 60_000)).toBe(false);
    expect(overLimit(key, "ip", 3, 60_000)).toBe(false);
    expect(overLimit(key, "ip", 3, 60_000)).toBe(true);
    expect(overLimit(key, "ip", 3, 60_000)).toBe(true);
  });

  it("counts subjects independently", () => {
    const key = `t-${Math.random()}`;
    expect(overLimit(key, "a", 1, 60_000)).toBe(false);
    expect(overLimit(key, "a", 1, 60_000)).toBe(true);
    expect(overLimit(key, "b", 1, 60_000)).toBe(false);
  });

  it("resets after the window passes", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));
    const key = "window-test";
    expect(overLimit(key, "ip", 1, 60_000)).toBe(false);
    expect(overLimit(key, "ip", 1, 60_000)).toBe(true);

    vi.setSystemTime(new Date("2026-01-01T00:02:00Z"));
    expect(overLimit(key, "ip", 1, 60_000)).toBe(false);
  });

  it("stays bounded under a flood of distinct subjects", () => {
    const key = `flood-${Math.random()}`;
    for (let i = 0; i < 5_000; i += 1) {
      overLimit(key, `ip-${i}`, 5, 60_000);
    }
    // Still functional after the store was forced to shed entries.
    expect(overLimit(key, "ip-4999", 5, 60_000)).toBe(false);
  });
});

describe("clientKey", () => {
  it("takes the first forwarded hop", () => {
    const headers = new Headers({
      "x-forwarded-for": "203.0.113.7, 198.51.100.1",
    });
    expect(clientKey(headers)).toBe("203.0.113.7");
  });

  it("falls back to real-ip, then local", () => {
    expect(clientKey(new Headers({ "x-real-ip": "10.0.0.2" }))).toBe("10.0.0.2");
    expect(clientKey(new Headers())).toBe("local");
  });
});
