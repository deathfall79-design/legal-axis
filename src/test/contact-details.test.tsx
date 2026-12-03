import {
  Outlet,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ContactSection } from "@/components/contact-section";
import { SiteFooter } from "@/components/site-footer";

const ADDRESS = "C66, 2nd Floor, East Nizamuddin, New Delhi – 110013";

// The footer renders a router <Link>, so it needs a router around it.
function renderFooter() {
  const rootRoute = createRootRoute({
    component: () => (
      <>
        <SiteFooter />
        <Outlet />
      </>
    ),
  });
  const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: "/" });
  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });

  return render(<RouterProvider router={router} />);
}

describe("Contact details", () => {
  it("links the office phone, WhatsApp, Instagram and email", () => {
    render(<ContactSection />);

    expect(screen.getByRole("link", { name: /call \+91 93196 30503/i })).toHaveAttribute(
      "href",
      "tel:+919319630503",
    );
    expect(screen.getByRole("link", { name: /whatsapp/i })).toHaveAttribute(
      "href",
      "https://wa.me/919319630503",
    );
    expect(screen.getByRole("link", { name: /instagram/i })).toHaveAttribute(
      "href",
      "https://www.instagram.com/mehmoodpracha?fqnt=Y3ZkNnIxdzJ0ZHMx&utm_source=qr",
    );
    expect(screen.getByRole("link", { name: /email/i })).toHaveAttribute(
      "href",
      "mailto:mp@legalaxis.net",
    );
  });

  it("shows the office address with an embedded map", () => {
    render(<ContactSection />);

    expect(screen.getByText(ADDRESS)).toBeInTheDocument();
    expect(screen.getByTitle(/office location/i)).toHaveAttribute(
      "src",
      expect.stringContaining("output=embed"),
    );
  });

  it("repeats the office address at the very bottom of the page", async () => {
    renderFooter();

    const footer = await waitFor(() => screen.getByRole("contentinfo"));
    expect(within(footer).getByText(ADDRESS)).toBeInTheDocument();
  });
});
