export type Errors = {
  title?: string;
  author?: string;
  url?: string;
};

export type NewBlogState = {
  errors: Errors;
  values: {
    title: string;
    author: string;
    url: string;
  };
};

export type FormState = {
  success: boolean;
  errors?: Errors;
  values: {
    title: string;
    author: string;
    url: string;
  };
};
