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
      <h2 className="text-2xl p-2">Blogs</h2>
      <form action={applyFilter}>
        <label className="font-bold p-2">Search by title</label>
        <input data-testid="filter-input" type="text" name="filter" />
        <button data-testid="search-button" type="submit">
          Search
        </button>
      </form>
      <ul data-testid="blogs-list">
        {blogs.map((blog) => (
          <li key={blog.id}>
            <ul className="bg-gray-200 rounded p-2 m-3">
              <Link className="font-bold" href={`/blogs/${blog.id}`}>
                Title: {blog.title}
              </Link>
              <li>Author: {blog.author}</li>
              <li>{blog.url}</li>
              <li>{blog.likes} likes</li>
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Blogs;
