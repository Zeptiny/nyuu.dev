import type { MetadataRoute } from "next";
import { LABS_PATH } from "@/content/labs";
import { PROJECTS, projectPath } from "@/content/projects";
import { SITE_URL } from "@/content/site";
import { LANGUAGES, localePath } from "@/i18n/languages";

export const dynamic = "force-static";

/** The home page, each project's and the labs page, in every language, each pointing at the others. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...PROJECTS.map(({ id }) => projectPath(id)), LABS_PATH];
  return paths.flatMap((path) => {
    const languages = Object.fromEntries(
      LANGUAGES.map(({ code, tag }) => [tag, `${SITE_URL}${localePath(code, path)}`]),
    );
    return LANGUAGES.map(({ code }) => ({
      url: `${SITE_URL}${localePath(code, path)}`,
      alternates: { languages },
    }));
  });
}
