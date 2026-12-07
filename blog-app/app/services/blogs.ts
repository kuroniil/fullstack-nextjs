import { eq } from "drizzle-orm";
import { db } from "../../db";
import { blogs } from "../../db/schema";

export const getBlogs = async () => {
  const blogs = await db.query.blogs.findMany();
  return blogs.sort((a, b) => b.likes - a.likes);
};

export const addBlog = async (
  title: string,
  author: string,
  url: string,
  likes: number,
) => {
  await db.insert(blogs).values({ title, author, url, likes });
};

export const getBlogById = async (id: number) => {
  return db.query.blogs.findFirst({
    where: eq(blogs.id, id),
  });
};

export const incrementLikes = async (blogId: number) => {
  const blog = await getBlogById(blogId);
  if (blog) {
    await db
      .update(blogs)
      .set({ likes: blog.likes + 1 })
      .where(eq(blogs.id, blogId));
  }
};
