import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { resolvePublicOrigin } from "./site-origin";

export const getSiteOrigin = createServerFn({ method: "GET" }).handler(() => {
  return resolvePublicOrigin(new URL(getRequest().url));
});