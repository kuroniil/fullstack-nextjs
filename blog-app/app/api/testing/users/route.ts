import bcrypt from "bcryptjs";
import { db } from "@/db";
import { users } from "@/db/schema";
import { NextResponse } from "next/server";

export const POST = async (request: any) => {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "This endpoint is not available in production" },
      { status: 403 },
    );
  }

  const { username, name, password } = await request.json();
  console.log(request.body);
  console.log(username, name, password);
  const passwordHash = await bcrypt.hash(password, 10);
  console.log(username, name, passwordHash);
  await db.insert(users).values({ username, name, passwordHash });

  return NextResponse.json({ message: "User created" }, { status: 200 });
};
