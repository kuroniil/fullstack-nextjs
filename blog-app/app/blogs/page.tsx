import { getBlogs } from "../services/blogs";

const blogs = getBlogs();

const Blogs = () => {
  return (
    <div>
      <h2>Blogs</h2>
      <ul>
        {blogs.map((blog) => (
          <li key={blog.id} style={{ padding: "3%" }}>
            <ul>
              <li>Title: {blog.title}</li>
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
