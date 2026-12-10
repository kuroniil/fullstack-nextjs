import { notFound } from "next/navigation";
import { getBlogById } from "../../services/blogs";
import { incrementBlogLikes, addToReadingList } from "../../actions/blogs";
import { getCurrentUser } from "@/app/services/session";
import { getReadingListByUser } from "@/app/services/users";

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const blog = await getBlogById(Number(id));

  if (!blog) {
    notFound();
  }

  const user = await getCurrentUser();
  if (!user) {
    return (
      <div className="bg-gray-200 rounded p-3">
        <h2 className="text-2xl">Title: {blog.title}</h2>
        <p>Author: {blog.author}</p>
        <p>Url: {blog.url}</p>
        <p>Likes: {blog.likes}</p>
      </div>
    );
  }

  const userWithReadingList = await getReadingListByUser(user.id);
  const readingList = userWithReadingList?.readingList;
  const blogInReadingList = readingList
    ?.map((e) => e.blog.id)
    .includes(Number(id));

  return (
    <div data-testid="blog-detail" className="bg-gray-200 rounded p-3">
      <h2 data-testid="blog-title" className="text-2xl">
        Title: {blog.title}
      </h2>
      <p data-testid="blog-author">Author: {blog.author}</p>
      <p>{blog.url}</p>
      <p>{blog.likes} likes</p>
      <div className="flex justify-end">
        <form action={incrementBlogLikes}>
          <input type="hidden" name="id" value={blog.id} />
          <button className="bg-red-300" type="submit">
            Like
          </button>
        </form>
        {!blogInReadingList && (
          <form action={addToReadingList}>
            <input type="hidden" name="id" value={blog.id} />
            <button
              data-testid="add-to-reading-list-button"
              className="bg-green-300"
              type="submit"
            >
              Add to reading list
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default BlogPage;
