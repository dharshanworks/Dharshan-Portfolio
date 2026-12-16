import { origin } from "@/config/site";
import { projects } from "@/config/projects";

export default function sitemap() {
  return origin
    ? [
        "/",
        "/overview",
        "/about",
        "/projects",
        ...projects.map((p) => "/projects/" + p.slug),
        "/skills",
        "/artificial-intelligence",
        "/software-engineering",
        "/cloud-devops",
        "/education",
        "/achievements",
        "/labs",
        "/resume",
        "/contact",
      ].map((path) => ({ url: origin + path }))
    : [];
}
