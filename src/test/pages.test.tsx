import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import HomePage from "@/app/page";
import PrivacyPage, { metadata } from "@/app/privacidade/page";

afterEach(cleanup);

describe("Institutional pages", () => {
  it("renders every navigation destination and the local editorial image", () => {
    const { container } = render(<HomePage />);
    for (const id of ["conteudo", "atuacao", "escritorio", "contato", "duvidas"]) {
      expect(container.querySelector(`#${id}`)).not.toBeNull();
    }
    expect(container.querySelector(".hero-editorial")?.getAttribute("src")).toContain(
      "graphite-legal-editorial.png",
    );
    expect(screen.getByRole("link", { name: /Política de privacidade/ })).toHaveAttribute(
      "href",
      "/privacidade",
    );
  });

  it("opens the mobile menu and closes it after choosing a section", () => {
    render(<HomePage />);
    fireEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    expect(screen.getByRole("navigation", { name: "Navegação no celular" })).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("navigation", { name: "Navegação no celular" }).querySelector("a")!,
    );
    expect(screen.queryByRole("navigation", { name: "Navegação no celular" })).toBeNull();
  });

  it("renders the independent privacy page and metadata", () => {
    render(<PrivacyPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Política de privacidade" }),
    ).toBeInTheDocument();
    expect(metadata.title).toBe("Política de privacidade");
    expect(screen.getByRole("link", { name: /Voltar ao início/ })).toHaveAttribute("href", "/");
  });
});
