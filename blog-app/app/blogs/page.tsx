import Link from "next/link";
import { getBlogs } from "../services/blogs";

const Blogs = () => {
  const blogs = getBlogs();

  return (
    <div>
      <h2>Blogs</h2>
      <ul>
        {blogs.map((blog) => (
          <li key={blog.id} style={{ padding: "3%" }}>
            <ul>
              <Link href={`/blogs/${blog.id}`}>Title: {blog.title}</Link>
              <li>Author: {blog.author}</li>
              <li>Url: {blog.url}</li>
              <li>Likes: {blog.likes}</li>
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Blogs;
