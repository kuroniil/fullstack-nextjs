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
    <div className="bg-gray-300 p-5 rounded">
      <h2 className="text-2xl">Create a new blog</h2>
      <form className="grid grid-cols-3 gap-1" action={formAction}>
        <label htmlFor="title" className="mt-5 col-span-1 self-center">
          Title
        </label>
        <div className="col-span-2 mt-5">
          <input
            id="title"
            type="text"
            name="title"
            required
            defaultValue={state.values?.title}
            className="w-full"
          />
          {state.errors?.title && (
            <p style={{ color: "red" }}>{state.errors?.title}</p>
          )}
        </div>
        <label htmlFor="author" className="mt-5 col-span-1 self-center">
          Author
        </label>
        <div className="col-span-2 mt-5 ">
          <input
            id="author"
            type="text"
            name="author"
            required
            defaultValue={state.values?.author}
            className="w-full"
          />
          {state.errors?.author && (
            <p style={{ color: "red" }}>{state.errors?.author}</p>
          )}
        </div>
        <label htmlFor="url" className="mt-5 col-span-1 self-center">
          URL
        </label>
        <div className="col-span-2 mt-5">
          <input
            id="url"
            type="text"
            name="url"
            required
            defaultValue={state.values?.url}
            className="w-full"
          />
          {state.errors?.url && (
            <p style={{ color: "red" }}>{state.errors?.url}</p>
          )}
        </div>
        <button
          data-testid="create-blog-button"
          className="col-span-3 justify-self-end mt-5 bg-gray-400"
          type="submit"
        >
          Create
        </button>
      </form>
    </div>
  );
};

export default NewBlog;
