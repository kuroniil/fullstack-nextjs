"use client";

import { useActionState, useEffect } from "react";
import { createBlog } from "../../actions/blogs";
import { FormState } from "@/types";
import { useRouter } from "next/navigation";
import { useNotification } from "../../components/NotificationContext";

const initialState: FormState = {
  success: false,
  errors: {},
  values: {
    title: "",
    author: "",
    url: "",
  },
};

const NewBlog = () => {
  const [state, formAction] = useActionState(createBlog, initialState);
  const { showNotification } = useNotification();
  const router = useRouter();

  useEffect(() => {
    if (state.success) {
      showNotification("Blog created");
      router.push("/blogs");
    }
  }, [state.success, showNotification, router]);

  return (
    <div>
      <h2>Create a new blog</h2>
      <form action={formAction}>
        <div>
          <label>
            Title
            <input
              type="text"
              name="title"
              required
              defaultValue={state.values?.title}
            />
          </label>
          {state.errors?.title && (
            <p style={{ color: "red" }}>{state.errors?.title}</p>
          )}
        </div>
        <div>
          <label>
            Author
            <input
              type="text"
              name="author"
              required
              defaultValue={state.values?.author}
            />
          </label>
          {state.errors?.author && (
            <p style={{ color: "red" }}>{state.errors?.author}</p>
          )}
        </div>
        <div>
          <label>
            Url
            <input
              type="text"
              name="url"
              required
              defaultValue={state.values?.url}
            />
          </label>
          {state.errors?.url && (
            <p style={{ color: "red" }}>{state.errors?.url}</p>
          )}
        </div>
        <button type="submit">Create</button>
      </form>
    </div>
  );
};

export default NewBlog;
