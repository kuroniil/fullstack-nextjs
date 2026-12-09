import { notFound } from "next/navigation";
import { getBlogById } from "../../services/blogs";
import { incrementBlogLikes } from "../../actions/blogs";

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const blog = await getBlogById(Number(id));

  if (!blog) {
    notFound();
  }

  return (
    <div className="bg-gray-200 rounded p-3">
      <h2 className="text-2xl">Title: {blog.title}</h2>
      <p>Author: {blog.author}</p>
      <p>Url: {blog.url}</p>
      <p>Likes: {blog.likes}</p>
      <form className="flex justify-end" action={incrementBlogLikes}>
        <input type="hidden" name="id" value={blog.id} />
        <button className="bg-red-300" type="submit">
          Like
        </button>
      </form>
    </div>
  );
};

export default BlogPage;
