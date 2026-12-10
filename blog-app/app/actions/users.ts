"use server";

import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { db } from "../../db";
import { readingList, users } from "../../db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export const registerUser = async (
  prevState: { error: string },
  formData: FormData,
) => {
  const username = (formData.get("username") as string)?.trim();
  const name = (formData.get("name") as string)?.trim();
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirm-password") as string;

  if (!username || username.length < 4) {
    return { error: "Username must be atleast 4 characters long" };
  }

  if (!password || password.length < 4) {
    return { error: "Password must be atleast 4 characters long" };
  }

  if (password !== confirmPassword) {
    return { error: "Password and confirmed password do not match" };
  }

  const passwordHash = await bcrypt.hash(password, 10);
  try {
    await db.insert(users).values({ username, name, passwordHash });
  } catch (error: any) {
    if (error.cause.constraint === "users_username_unique") {
      return { error: "Given username is already taken" };
    }
    return { error: "Registering user failed" };
  }

  redirect("/login");
};

export const generateToken = async (formData: FormData) => {
  const username = formData.get("username") as string;
  const token = crypto.randomUUID();
  await db
    .update(users)
    .set({ token: token })
    .where(eq(users.username, username));
  console.log("token set for user", username, token);
  revalidatePath("/me");
};

export const setBlogAsRead = async (formData: FormData) => {
  // important comment
  const readingListEntryId = formData.get("readingListEntryId") as string;
  await db
    .update(readingList)
    .set({ read: true })
    .where(eq(readingList.id, Number(readingListEntryId)));
  revalidatePath("/me");
};
