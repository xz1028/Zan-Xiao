import { notFound } from "next/navigation"
import { getDictionary } from "@/i18n/dictionaries"
import { pageLocale, pageMetadata } from "@/i18n/page"
import { getPosts } from "@/i18n/posts"

import { Markdown } from "@/components/markdown"

type Params = { params: Promise<{ locale: string; slug: string }> }
export async function generateMetadata({ params }: Params) {
  const p = await params,
    locale = await pageLocale(params),
    post = getPosts(locale).find((x) => x.slug === p.slug)
  return {
    ...pageMetadata(locale, "blog", `/${p.slug}`),
    title: post?.title,
    description: post?.description,
  }
}
export default async function Post({ params }: Params) {
  const p = await params,
    locale = await pageLocale(params),
    d = getDictionary(locale),
    post = getPosts(locale).find((x) => x.slug === p.slug)
  if (!post) notFound()
  return (
    <article>
      <header className="zx-page-heading">
        <a className="zx-eyebrow" href={`/${locale}/blog`}>
          ← {d.nav.blog}
        </a>
        <h1>{post.title}</h1>
        <p>{post.description}</p>
        <p className="zx-project-meta">
          {d.sections.updated}{" "}
          <time dateTime={post.updatedAt}>
            {new Intl.DateTimeFormat(locale, {
              dateStyle: "long",
              timeZone: "UTC",
            }).format(new Date(post.updatedAt))}
          </time>
        </p>
      </header>
      <div className="typeset zx-prose">
        <Markdown>{post.content}</Markdown>
      </div>
    </article>
  )
}
