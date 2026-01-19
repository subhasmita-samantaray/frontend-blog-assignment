import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchBlogById } from "../api";

const BlogDetail = () => {
  const { id } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ["blog", id],
    queryFn: () => fetchBlogById(id!),
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading blog</p>;

  return (
    <div className="blog-container">
      <Link to="/" style={{ color: "#5b5df0" }}>
        ← Back to Blogs
      </Link>

      <img src={data.coverImage} alt={data.title} />

      <h2>{data.title}</h2>
      <p className="blog-category">{data.category.join(" • ")}</p>

      <p style={{ marginTop: "20px", lineHeight: "1.7" }}>
        {data.content}
      </p>
    </div>
  );
};

export default BlogDetail;
