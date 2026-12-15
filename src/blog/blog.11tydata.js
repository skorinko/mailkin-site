// Blog posts: English only, written by Dmitry. Each one is an Article with breadcrumbs.
// blog.njk in this folder is the list page at /blog/.
export default {
  schema: ["article"],
  tags: ["post"],
  layout: "post.njk",
  eleventyComputed: {
    permalink: (d) => (d.page.fileSlug === "blog" ? "/blog/" : `/blog/${d.page.fileSlug}/`),
    crumbs: (d) => (d.page.fileSlug === "blog" ? [{ name: "Blog" }] : [{ name: "Blog", url: "/blog/" }, { name: d.short || d.title }]),
  },
};
