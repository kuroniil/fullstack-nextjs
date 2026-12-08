import { eq, desc } from "drizzle-orm";
import { db } from "../../db";
import { blogs } from "../../db/schema";
import { getCurrentUser } from "./session";

export const getBlogs = async () => {
  return await db.query.blogs.findMany({ orderBy: desc(blogs.likes) });
};

export const addBlog = async (
  title: string,
  author: string,
  url: string,
  likes: number,
) => {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Not logged in");
  }

  await db.insert(blogs).values({ title, author, url, likes, userId: user.id });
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
      .set({ likes: (blog?.likes || 0) + 1 })
      .where(eq(blogs.id, blogId));
  }
};
