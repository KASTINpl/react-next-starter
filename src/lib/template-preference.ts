import { cookies } from "next/headers";
import { isTemplate } from "./templates";

export const preferenceCookie = "starter-template";
export async function currentTemplate() {
  const value = (await cookies()).get(preferenceCookie)?.value;
  return isTemplate(value) ? value : "apple";
}
