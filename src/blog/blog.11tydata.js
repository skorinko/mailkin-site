// Blog posts: English only, written by Dmitry. Each one is an Article with breadcrumbs.
export default {
  schema: ["article"],
  tags: ["post"],
  layout: "post.njk",
  eleventyComputed: {
    permalink: (d) => `/blog/${d.page.fileSlug}/`,
    // No blog list page yet, so the trail is Home › this post.
    crumbs: (d) => [{ name: d.short || d.title }],
  },
};
