import { getDictionary } from "@/i18n/dictionaries"
import { getPosts } from "@/i18n/posts"

import { SITE_INFO } from "@/config/site"
import { markdownResponse } from "@/lib/markdown-response"

const d = getDictionary("en")
export const dynamic = "force-static"
export function GET() {
  const pages = ["", "/research", "/career", "/contact", "/blog"]
  return markdownResponse(
    `# ${d.brand.name}\n\n${d.hero.intro}\n\n## English and Chinese pages\n\n${pages.map((path) => `- ${SITE_INFO.url}/en${path}\n- ${SITE_INFO.url}/zh${path}`).join("\n")}\n\n## Notes\n\n${getPosts(
      "en"
    )
      .map((p) => `- [${p.title}](${SITE_INFO.url}/en/blog/${p.slug})`)
      .join(
        "\n"
      )}\n\n## CV\n\n- [English CV (PDF)](${SITE_INFO.url}/ZX-CV.pdf)\n\n## Text mirrors\n\n- [About](${SITE_INFO.url}/about.md)\n- [Projects](${SITE_INFO.url}/projects.md)\n- [Experience](${SITE_INFO.url}/experience.md)\n- [Education](${SITE_INFO.url}/education.md)\n- [Honours](${SITE_INFO.url}/recognition.md)\n`
  )
}
