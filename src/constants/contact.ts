const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5561996332981").replace(
  /\D/g,
  ""
);

export const contactInfo = {
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/company/zansk",
  email: process.env.NEXT_PUBLIC_EMAIL || "zanskco@gmail.com",
} as const;

export const DEFAULT_MESSAGE =
  "Olá! Vim pelo site da Zansk Tech e quero conversar sobre um projeto.";

export function whatsappLink(message: string = DEFAULT_MESSAGE): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(subject: string, body?: string): string {
  const params = [`subject=${encodeURIComponent(subject)}`];
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${contactInfo.email}?${params.join("&")}`;
}
