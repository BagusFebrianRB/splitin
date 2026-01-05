import { nanoid } from "nanoid";

export function generateShareToken(): string {
  return nanoid(12); // Short, URL-safe token
}

export function generateShareUrl(token: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  return `${baseUrl}/split/${token}`;
}
