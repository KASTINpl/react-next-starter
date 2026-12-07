"use server";

import { cookies } from "next/headers";
import { preferenceCookie } from "../lib/template-preference";
import { isTemplate } from "../lib/templates";

export async function chooseTemplate(data: FormData) {
  const value = data.get("template");
  if (!isTemplate(value)) return;
  (await cookies()).set(preferenceCookie, value, {
    path: "/",
    sameSite: "lax",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 365,
  });
}
