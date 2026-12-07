export const generalMessage =
  "Olá! Encontrei o escritório pelo site e gostaria de informações sobre o atendimento.";
export function whatsappLink(number: string, area?: string) {
  const digits = number.replace(/\D/g, "");
  if (!/^\d{12,15}$/.test(digits)) return null;
  const message = area
    ? `Olá! Encontrei o escritório pelo site e gostaria de informações sobre o atendimento em ${area}.`
    : generalMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
