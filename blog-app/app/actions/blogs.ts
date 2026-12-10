"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { addBlog, incrementLikes, blogToReadingList } from "../services/blogs";
import { auth } from "@/auth";
import { Errors, FormState } from "@/types";

export const createBlog = async (
  prevState: FormState,
  formData: FormData,
): Promise<FormState> => {
  const session = await auth();
  if (!session) {
    redirect("/login");
  }

  const errors: Errors = {};

  const title = formData.get("title") as string;
  if (!title || title.length < 5) {
    errors["title"] = "Title must be atleast 5 characters long";
  }
  const author = formData.get("author") as string;
  if (!author || author.length < 5) {
    errors["author"] = "Author name must be atleast 5 characters long";
  }
  const url = formData.get("url") as string;
  if (!url || url.length < 5) {
    errors["url"] = "The URL must be atleast 5 characters long";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors, values: { title, author, url } };
  }

  await addBlog(title, author, url, 0);
  revalidatePath("/blogs");
  return { success: true, errors, values: { title, author, url } };
};

export const incrementBlogLikes = async (formData: FormData) => {
  const id = Number(formData.get("id"));
  await incrementLikes(id);
  revalidatePath(`/blogs/${id}`);
  revalidatePath("/blogs");
};

export const addToReadingList = async (formData: FormData) => {
  const id = Number(formData.get("id"));
  await blogToReadingList(id);
  revalidatePath(`/blogs/${id}`);
  revalidatePath("/blogs");
};

export const applyFilter = async (formData: FormData) => {
  const filterString = formData.get("filter");
  revalidatePath("/blogs");
  redirect(`/blogs?filter=${filterString}`);
};
