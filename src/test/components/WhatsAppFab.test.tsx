import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { WhatsAppFab } from "../../components/WhatsAppFab";
import { WA_DEFAULT } from "../../components/icons";

describe("WhatsAppFab", () => {
  it("renders an anchor with the correct aria-label", () => {
    render(<WhatsAppFab />);
    const link = screen.getByRole("link", { name: /chat on whatsapp/i });
    expect(link).toBeInTheDocument();
  });

  it("points to the correct WhatsApp URL", () => {
    render(<WhatsAppFab />);
    const link = screen.getByRole("link", { name: /chat on whatsapp/i });
    expect(link).toHaveAttribute("href", WA_DEFAULT);
  });

  it("contains the WhatsApp SVG icon", () => {
    render(<WhatsAppFab />);
    // The icon SVG is aria-hidden, so we query by the link and check for an svg child
    const link = screen.getByRole("link", { name: /chat on whatsapp/i });
    expect(link.querySelector("svg")).not.toBeNull();
  });
});
