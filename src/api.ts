import axios from "axios";

const API_URL = "http://localhost:3001/blogs";

export const fetchBlogs = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const fetchBlogById = async (id: string) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};
