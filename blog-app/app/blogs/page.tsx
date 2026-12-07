import Link from "next/link";
import { getBlogs } from "../services/blogs";
import { applyFilter } from "../actions/blogs";

const Blogs = async ({
  searchParams,
}: {
  searchParams: Promise<{ filter: string }>;
}) => {
  const { filter } = await searchParams;
  const allBlogs = await getBlogs();
  const blogs =
    filter === undefined
      ? allBlogs
      : allBlogs.filter((blog) => blog.title.includes(filter));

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
      <form action={applyFilter}>
        <label>Search by title</label>
        <input type="text" name="filter" />
        <button type="submit">Search</button>
      </form>
    </div>
  );
};
export default Blogs;
