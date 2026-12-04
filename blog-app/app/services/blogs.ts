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
  return blogs;
};
