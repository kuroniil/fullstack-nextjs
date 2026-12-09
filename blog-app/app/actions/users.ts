"use server";

import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { db } from "../../db";
import { users } from "../../db/schema";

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
