import { describe, expect, it } from "vitest";
import {
  DEFAULT_SETTINGS,
  normaliseSettings,
  projectSlug,
} from "@/lib/settings";

describe("projectSlug", () => {
  it("slugifies a title", () => {
    expect(projectSlug("Morrow & Kin!", "fallback")).toBe("morrow-kin");
  });

  it("falls back when nothing survives slugification", () => {
    expect(projectSlug("!!!", "project-1")).toBe("project-1");
  });

  it("caps the length at 60 characters", () => {
    expect(projectSlug("a".repeat(200), "")).toHaveLength(60);
  });
});

describe("normaliseSettings", () => {
  it("returns usable defaults for garbage input", () => {
    for (const input of [null, "nope", { projects: "not-an-array" }]) {
      const out = normaliseSettings(input);
      expect(out.name).toBe(DEFAULT_SETTINGS.name);
      expect(out.heroTitle).toBe(DEFAULT_SETTINGS.heroTitle);
      expect(out.projects.length).toBeGreaterThan(0);
      expect(out.capabilities.length).toBeGreaterThan(0);
      expect(out.nav.length).toBeGreaterThan(0);
      expect(out.maintenance).toBe(false);
    }
  });

  it("truncates overlong strings instead of keeping them", () => {
    const out = normaliseSettings({ name: "x".repeat(500) });
    expect(out.name).toHaveLength(80);
  });

  it("keeps a valid patch and drops invalid fields", () => {
    const out = normaliseSettings({
      tagline: "Made to order",
      phone: 12345,
      maintenance: "yes",
    });
    expect(out.tagline).toBe("Made to order");
    expect(out.phone).toBe(DEFAULT_SETTINGS.phone);
    expect(out.maintenance).toBe(false);
  });

  it("always provides a reply time for the contact copy", () => {
    expect(normaliseSettings({}).replyTime).toBe("two working days");
    expect(normaliseSettings({ replyTime: "" }).replyTime).toBe(
      DEFAULT_SETTINGS.replyTime,
    );
  });

  it("normalises projects and keeps only complete FAQs", () => {
    const out = normaliseSettings({
      projects: [{ title: "Atlas site", body: "Body" }],
      faqs: [
        { q: "How long?", a: "A few weeks." },
        { q: "Missing answer" },
      ],
    });
    expect(out.projects).toHaveLength(1);
    expect(out.projects[0].slug).toBe("atlas-site");
    expect(out.faqs).toHaveLength(1);
  });
});
