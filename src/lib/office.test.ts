import { describe, expect, it } from "vitest";
import { generalMessage, office, whatsappLink } from "./office";
describe("Office contact rules", () => {
  it("uses the supplied Brazilian WhatsApp number", () => {
    expect(new URL(whatsappLink(office.whatsapp) || "").pathname).toBe("/5561982796638");
  });
  it("encodes the exact general message", () => {
    expect(new URL(whatsappLink(office.whatsapp) || "").searchParams.get("text")).toBe(
      "Olá! Encontrei o escritório pelo site e gostaria de informações sobre o atendimento.",
    );
    expect(generalMessage).toBe(
      "Olá! Encontrei o escritório pelo site e gostaria de informações sobre o atendimento.",
    );
  });
  it("includes the chosen area in its contact message", () => {
    expect(
      new URL(whatsappLink(office.whatsapp, "Direito Empresarial") || "").searchParams.get("text"),
    ).toBe(
      "Olá! Encontrei o escritório pelo site e gostaria de informações sobre o atendimento em Direito Empresarial.",
    );
  });
  it("lists only the area supplied by the user", () => {
    expect(office.areas.map((area) => area.name)).toEqual(["Direito Empresarial"]);
  });
  it("does not make a contact link for an unconfigured number", () => {
    expect(whatsappLink("")).toBeNull();
  });
});
