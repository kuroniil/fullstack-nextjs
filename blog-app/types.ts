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
  errors?: Errors;
  values: {
    title: string;
    author: string;
    url: string;
  };
};
