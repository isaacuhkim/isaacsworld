import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/index.html", destination: "/front", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/projects.html", destination: "/projects", permanent: true },
      { source: "/blog.html", destination: "/thoughts", permanent: true },
      { source: "/post.html", destination: "/thoughts", permanent: true },
      { source: "/movies-books.html", destination: "/film-book", permanent: true },
    ];
  },
};

export default nextConfig;
