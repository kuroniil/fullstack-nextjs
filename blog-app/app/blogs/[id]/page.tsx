import { notFound } from "next/navigation";
import { getBlogById } from "../../services/blogs";

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const blog = getBlogById(Number(id));

  if (!blog) {
    notFound();
  }

  return (
    <div>
      <ul>
        <li>Title: {blog.title}</li>
        <li>Author: {blog.author}</li>
        <li>Url: {blog.url}</li>
        <li>Likes: {blog.likes}</li>
      </ul>
    </div>
  );
};

export default BlogPage;
