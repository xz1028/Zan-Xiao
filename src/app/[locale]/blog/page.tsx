import { getDictionary } from "@/i18n/dictionaries"
import { pageLocale, pageMetadata, type LocaleParams } from "@/i18n/page"
import { getPosts } from "@/i18n/posts"

import { BlogList } from "@/components/localized/blog"

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata(await pageLocale(params), "blog")
}
export default async function BlogPage({ params }: LocaleParams) {
  const locale = await pageLocale(params),
    d = getDictionary(locale)
  return (
    <>
      <header className="zx-page-heading">
        <p className="zx-eyebrow">{d.nav.blog}</p>
        <h1>{d.sections.blogTitle}</h1>
      </header>
      <div className="zx-section-content">
        <BlogList locale={locale} posts={getPosts(locale)} searchable />
      </div>
    </>
  )
}
