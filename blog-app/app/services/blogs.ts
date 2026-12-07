const blogs = [
  {
    id: 1,
    title: "React Server Components",
    author: "Teppo",
    url: "blogisivu.com",
    likes: 433,
  },
  {
    id: 2,
    title: "Next.js",
    author: "Seppo",
    url: "blogisivu.com",
    likes: 32,
  },
  {
    id: 3,
    title: "Dynamic rendering",
    author: "Teppo",
    url: "blogit.fi",
    likes: 2,
  },
];

let nextId = 4;

export const getBlogs = () => {
  return blogs.sort((a, b) => b.likes - a.likes);
};

export const addBlog = (
  title: string,
  author: string,
  url: string,
  likes: number,
) => {
  blogs.push({ id: nextId++, title, author, url, likes });
};

export const getBlogById = (id: number) => {
  return blogs.find((blog) => id === blog.id);
};

export const incrementLikes = (blogId: number) => {
  const blog = blogs.find((blog) => blogId === blog.id);
  if (blog) {
    blog.likes += 1;
  }
};
