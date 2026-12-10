/**
 * Static frontend deployment regression tests.
 *
 * Run ONLY with VITE_STATIC_MODE=true:
 *   VITE_STATIC_MODE=true npm run test --workspace @hp/web -- tests/static-mode.spec.ts
 *
 * These tests prove the Netlify frontend-only build serves verified public
 * content with zero backend requests, and that backend-only surfaces fail
 * fast (503 STATIC_MODE) instead of hitting the network. Live-mode tests
 * must run WITHOUT this variable (see tests/data.spec.ts).
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import App from "../src/App";
import { CredentialCard } from "../src/features/credentials/CredentialCard";
import { ApiError, api, isStaticMode } from "../src/lib/api";
import {
  staticCertificates,
  staticEducation,
  staticHome,
  staticProfile,
  staticProjectCount,
  staticProjectIndex,
  staticProjects,
  staticSkills,
  staticTimeline,
} from "../src/data/staticPortfolio";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

// Skipped in live mode (default `npm test`); runs only with VITE_STATIC_MODE=true.
describe.runIf(isStaticMode)("static frontend deployment (VITE_STATIC_MODE=true)", () => {
  it("static mode flag is enabled for this suite", () => {
    expect(isStaticMode).toBe(true);
  });

  it("serves the full verified dataset without any network request", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const home = await api.publicHome();
    expect(home.profile?.name).toBe("Harsh Pandey");
    expect(home.profile?.email).toBe("harshap17058@gmail.com");
    expect(home.projects).toHaveLength(16);
    expect(home.projectIndex).toHaveLength(16);
    expect(home.projectCount).toBe(16);
    expect(home.skills.length).toBeGreaterThan(40);
    expect(home.education).toHaveLength(1);
    expect(home.certificates.length).toBeGreaterThanOrEqual(5);
    expect(home.certTotal).toBe(42);
    // Backend features stay off in static deployments.
    expect(home.publicSettings.chatEnabled).toBe(false);
    expect(home.publicSettings.contactEnabled).toBe(false);
    expect(home.publicSettings.analyticsEnabled).toBe(false);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("mirrors the seed: slugs, counts and featured certificates", () => {
    const slugs = staticProjects.map((p) => p.slug);
    for (const expected of ["orchestraai", "senseline", "intelligent-surveillance-system", "quantummind", "skillmatch"]) {
      expect(slugs).toContain(expected);
    }
    expect(staticProjectCount).toBe(16);
    expect(staticProjectIndex).toHaveLength(16);
    expect(staticCertificates).toHaveLength(42);
    expect(staticCertificates.filter((c) => c.featured)).toHaveLength(8);
    expect(staticSkills).toHaveLength(50);
    expect(staticEducation).toHaveLength(1);
    expect(staticTimeline).toHaveLength(20);
    expect(staticProfile.resumeUrl).toBe("/files/HARSH-RESUME.pdf");
    expect(staticProfile.avatarUrl).toBe("/files/harsh-photo.jpeg");
    // Every certificate points at its real source document (seed filename
    // mapping, copied 1:1 into the static public dir) — no invented links,
    // and no external credential URLs (the seed never sets credentialUrl).
    for (const cert of staticCertificates) {
      expect(cert.fileUrl).toMatch(/^\/certificates\/.+/);
      expect(cert.credentialUrl).toBeNull();
    }
    expect(staticCertificates.filter((c) => c.category === "BACKEND").length).toBeGreaterThanOrEqual(3);
  });

  it("resolves project case pages from local data (cache-first, no fetch)", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const { project } = await api.project("senseline");
    expect(project.title).toBe("SENSELINE");
    expect(project.shortDescription).toContain("measurement");
    await expect(api.project("does-not-exist")).rejects.toMatchObject({ status: 404 });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("filters + paginates the credential archive locally like the API", async () => {
    const all = await api.certificates({});
    expect(all.total).toBe(42);
    expect(all.pageSize).toBe(24);
    const backend = await api.certificates({ category: "BACKEND" });
    expect(backend.total).toBeGreaterThanOrEqual(3);
    expect(backend.certificates.every((c) => c.category === "BACKEND")).toBe(true);
    const search = await api.certificates({ search: "kubernetes-xyz-nothing" });
    expect(search.total).toBe(0);
  });

  it("analytics tracking is a local no-op (no beacons without consent/backend)", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    await expect(api.track("page_view", "/")).resolves.toBeUndefined();
    await expect(api.track("resume_download")).resolves.toBeUndefined();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("backend-only surfaces reject fast with STATIC_MODE instead of networking", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    await expect(api.chat("hello")).rejects.toMatchObject({ code: "STATIC_MODE", status: 503 });
    await expect(api.chatSuggestions()).rejects.toMatchObject({ code: "STATIC_MODE" });
    await expect(
      api.contact({ name: "A", email: "a@b.co", message: "hello world!" }),
    ).rejects.toMatchObject({ code: "STATIC_MODE" });
    await expect(api.stats()).rejects.toMatchObject({ code: "STATIC_MODE" });
    await expect(api.github()).rejects.toMatchObject({ code: "STATIC_MODE" });
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(ApiError).toBeDefined();
    expect(staticHome.publicSettings.maintenanceMode).toBe(false);
  });

  it("renders the homepage client-side with zero backend requests", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    window.scrollTo = (() => undefined) as unknown as typeof window.scrollTo;
    render(createElement(MemoryRouter, { initialEntries: ["/"] }, createElement(App)));
    // Hero + selected work resolve from the bundled dataset (no API).
    await waitFor(() => expect(screen.getAllByText(/Selected work/i).length).toBeGreaterThan(0), { timeout: 8000 });
    expect(screen.getAllByText(/Harsh Pandey/i).length).toBeGreaterThan(0);
    // Direct-contact alternatives stay available in static mode.
    expect(
      screen.getByRole("link", { name: /send me an email/i }).getAttribute("href"),
    ).toBe("mailto:harshap17058@gmail.com");
    // Disabled assistant surfaces leave no dead entry points behind.
    expect(screen.queryByRole("button", { name: /ask harsh/i })).toBeNull();
    expect(fetchSpy).not.toHaveBeenCalled();
  }, 20000);

  it("renders the credential archive route with all 42 records, no backend", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    window.scrollTo = (() => undefined) as unknown as typeof window.scrollTo;
    render(createElement(MemoryRouter, { initialEntries: ["/credentials"] }, createElement(App)));
    await waitFor(() => expect(screen.getByText(/42 credentials/i)).toBeTruthy(), { timeout: 8000 });
    // Page 1 of 2 (pageSize 24), then page 2 holds the remaining 18.
    expect(screen.getAllByText(/view details/i)).toHaveLength(24);
    const next = screen.getByRole("button", { name: /next/i });
    next.click();
    await waitFor(() => expect(screen.getByText(/page 2 of 2/i)).toBeTruthy(), { timeout: 8000 });
    expect(screen.getAllByText(/view details/i)).toHaveLength(18);
    expect(fetchSpy).not.toHaveBeenCalled();
  }, 20000);

  it("renders credential cards with real documents, and metadata when none", async () => {
    const noop = () => undefined;
    const pdf = staticCertificates.find((c) => c.fileUrl?.endsWith(".pdf"))!;
    const { unmount } = render(createElement(CredentialCard, { certificate: pdf, index: 0, onOpen: noop }));
    // Genuine document link (seed-confirmed source file, statically served).
    const dl = screen.getByRole("link", { name: /^pdf$/i });
    expect(dl.getAttribute("href")).toBe(pdf.fileUrl);
    expect(screen.getByText(/pdf document/i)).toBeTruthy();
    unmount();

    const image = staticCertificates.find((c) => /\.(png|jpe?g|webp|avif|gif)$/i.test(c.fileUrl ?? ""))!;
    const imageRender = render(createElement(CredentialCard, { certificate: image, index: 1, onOpen: noop }));
    // Decorative thumbnail (empty alt): assert the real document URL on the node.
    const thumb = imageRender.container.querySelector("img");
    expect(thumb?.getAttribute("src")).toBe(image.fileUrl);
    imageRender.unmount();

    // A record without a document still shows title, issuer, date, category.
    const orphan = { ...pdf, id: "static-cert-orphan", fileUrl: null };
    render(createElement(CredentialCard, { certificate: orphan, index: 2, onOpen: noop }));
    expect(screen.getByText(/details only/i)).toBeTruthy();
    expect(screen.getByText(pdf.title)).toBeTruthy();
    expect(screen.getByText(pdf.issuer)).toBeTruthy();
  });
});
