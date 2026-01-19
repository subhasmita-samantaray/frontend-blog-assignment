import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { fetchBlogs } from "../api";

/* ---------- Type definition (important for TS safety) ---------- */
type Blog = {
  id: string;
  title: string;
  description: string;
  category: string[];
  date: string;
  coverImage: string;
};

/* ---------- Utility: format date nicely ---------- */
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const BlogList = () => {
  const [category, setCategory] = useState<string>("ALL");

  const {
    data,
    isLoading,
    isError,
  } = useQuery<Blog[]>({
    queryKey: ["blogs"],
    queryFn: fetchBlogs,
  });

  /* ---------- Loading UI ---------- */
  if (isLoading) {
    return (
      <p className="status">Loading blogs...</p>
    );
  }

  /* ---------- Error UI ---------- */
  if (isError || !data) {
    return (
      <p className="status error">
        Failed to load blogs. Please try again.
      </p>
    );
  }

  /* ---------- Category List (FIXED TYPE ISSUE) ---------- */
  const categories: string[] = [
    "ALL",
    ...Array.from(
      new Set<string>(data.flatMap((blog) => blog.category))
    ),
  ];

  /* ---------- Filtered Blogs ---------- */
  const filteredBlogs =
    category === "ALL"
      ? data
      : data.filter((blog) => blog.category.includes(category));

  return (
    <div className="app-container">
      <h1 className="main-title">Blog List</h1>
      <p className="subtitle">
        Insights on finance, education & professional growth
      </p>

      {/* ---------- Category Filter ---------- */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ marginBottom: "30px", padding: "8px" }}
      >
        {categories.map((cat: string) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* ---------- Blog Grid ---------- */}
      <div className="blog-grid">
        {filteredBlogs.map((blog) => (
          <Link
            key={blog.id}
            to={`/blog/${blog.id}`}
          >
            <div className="blog-card">
              <img
                src={blog.coverImage}
                alt={blog.title}
              />

              <div className="blog-content">
                <div className="blog-category">
                  {blog.category.join(" • ")}
                </div>

                <div className="blog-title">
                  {blog.title}
                </div>

                <div className="blog-desc">
                  {blog.description}
                </div>

                <small style={{ color: "#777" }}>
                  {formatDate(blog.date)}
                </small>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BlogList;
