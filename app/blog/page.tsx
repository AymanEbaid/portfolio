import { notFound } from "next/navigation";

export const metadata = {
  title: "Blog | Ayman Mohamed",
  description:
    "Thoughts on code, architecture, and building scalable web applications with React and Laravel.",
  robots: {
    index: false,
    follow: false,
  },
};

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  notFound();

  return (
    <main className="min-h-screen">
      {/* Header */}
      <div className="border-b border-white/5 bg-black/20">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Blog
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Thoughts on code, architecture, and building scalable web
            applications with React and Laravel.
          </p>
        </div>
      </div>

      {/* Posts */}
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        {posts.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-muted-foreground">
              No posts yet. Check back soon!
            </p>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl space-y-8">
            {posts.map((post) => (
              <article key={post.slug} className="group relative">
                <Link href={`/blog/${post.slug}`}>
                  <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all duration-300 hover:border-primary/30 hover:bg-white/[0.04] sm:p-8">
                    <div className="space-y-4">
                      {/* Meta */}
                      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          {formatDate(post.date)}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
                        <span className="flex items-center gap-1.5">
                          <Tag className="h-3.5 w-3.5" />
                          <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                            {post.category}
                          </span>
                        </span>
                        <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
                        <span>{post.readTime}</span>
                      </div>

                      {/* Title */}
                      <h2 className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-primary">
                        {post.title}
                      </h2>

                      {/* Excerpt */}
                      <p className="line-clamp-2 text-muted-foreground">
                        {post.excerpt}
                      </p>

                      {/* Tags */}
                      {post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {post.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Read more */}
                      <div className="flex items-center gap-2 text-sm font-medium text-primary">
                        Read article
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>

                    {/* Bottom border accent */}
                    <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-transparent via-primary to-transparent transition-all duration-500 group-hover:w-full" />
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
