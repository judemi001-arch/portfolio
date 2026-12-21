import { beforeEach, describe, expect, it, vi } from "vitest";
import { jsonDocMock, resetStore, store } from "./json-doc-store";

vi.mock("@/lib/json-doc", () => jsonDocMock);

import {
  addTestimonial,
  approveTestimonial,
  deleteTestimonial,
  getTestimonials,
  testimonialWithToken,
  updateTestimonial,
} from "@/lib/testimonials";

const input = {
  name: "Ada",
  role: "Founder",
  quote: "A sentence long enough to pass validation for the words form.",
  email: "ada@example.com",
};

describe("testimonial token flow", () => {
  beforeEach(() => resetStore());

  it("stores a pending entry that the token can read", async () => {
    const { id, token } = await addTestimonial(input);
    const entry = await testimonialWithToken(id, token);
    expect(entry?.status).toBe("pending");
    expect(entry?.quote).toBe(input.quote);
    // The raw token is never persisted — only its hash.
    expect(store.get("testimonials.json")).not.toContain(token);
  });

  it("rejects a wrong token", async () => {
    const { id } = await addTestimonial(input);
    expect(await testimonialWithToken(id, "not-the-token")).toBeNull();
    expect(await testimonialWithToken("missing-id", "x")).toBeNull();
  });

  it("allows editing only while unpublished", async () => {
    const { id, token } = await addTestimonial(input);

    const ok = await updateTestimonial(id, token, {
      ...input,
      quote: "Updated words that are still long enough to be accepted here.",
    });
    expect(ok).toBe(true);

    await approveTestimonial(id);
    expect(await testimonialWithToken(id, token)).toMatchObject({
      status: "published",
    });

    const afterPublish = await updateTestimonial(id, token, {
      ...input,
      quote: "Trying to change published words should not be possible at all.",
    });
    expect(afterPublish).toBe(false);
  });

  it("deletes by id", async () => {
    const { id, token } = await addTestimonial(input);
    await deleteTestimonial(id);
    expect(await testimonialWithToken(id, token)).toBeNull();
    expect(await getTestimonials()).toHaveLength(0);
  });
});
