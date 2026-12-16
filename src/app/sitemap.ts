import { origin } from "@/config/site";
import { projects } from "@/config/projects";
export default function sitemap() {
  return origin
    ? [
        "/",
        "/resume",
        "/projects",
        ...projects.map((p) => "/projects/" + p.slug),
      ].map((path) => ({ url: origin + path }))
    : [];
}
