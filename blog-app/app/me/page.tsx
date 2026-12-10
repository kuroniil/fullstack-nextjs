import Link from "next/link";
import { notFound } from "next/navigation";
import { getCurrentUser } from "../services/session";
import { getReadingListByUser } from "../services/users";
import { generateToken, setBlogAsRead } from "../actions/users";

const Me = async () => {
  const user = await getCurrentUser();
  if (!user) {
    notFound();
  }
  const userFromDb = await getReadingListByUser(user.id);
  const token = userFromDb?.token;
  const readingList = userFromDb?.readingList;

  const unreadBlogs = readingList?.filter((b) => b.read === false);
  const readBlogs = readingList?.filter((b) => b.read === true);

  return (
    <div className="bg-gray-200 rounded p-5 flex flex-col gap-4">
      <h2 className="text-2xl">My profile</h2>
      <div className="flex flex-col gap-2">
        <p>
          <b>Name:</b> {user?.name}
        </p>
        <p>
          <b>Username:</b> {user?.username}
        </p>
      </div>
      <hr className="border-gray-400" />
      <h2 className="text-xl">Reading List</h2>
      <h3 className="text-lg">Unread ({unreadBlogs?.length})</h3>
      {unreadBlogs?.map((entry) => (
        <div
          className="rounded bg-blue-100 font-bold text-blue-500 p-2"
          key={entry.id}
        >
          <Link href={`/blogs/${entry.blog.id}`}>{entry.blog.title}</Link>
          <form
            action={setBlogAsRead}
            className="text-black font-normal bg-green-300 float-right rounded"
          >
            <input type="hidden" name="readingListEntryId" value={entry.id} />
            <button type="submit">mark as read</button>
          </form>
        </div>
      ))}
      <h3 className="text-lg">Read ({readBlogs?.length})</h3>
      {readBlogs?.map((entry) => (
        <div
          className="rounded bg-blue-100 font-bold text-blue-500 p-2"
          key={entry.id}
        >
          <Link href={`/blogs/${entry.blog.id}`}>{entry.blog.title}</Link>
        </div>
      ))}
      <hr className="border-gray-400" />
      <h2 className="text-xl">API Token</h2>
      {token ? (
        <div className="bg-gray-300 rounded p-5 flex flex-col gap-2">
          <p>Current token:</p>
          <p>{token}</p>
        </div>
      ) : (
        <p>No token associated with user {user?.username}</p>
      )}
      <form action={generateToken}>
        <input name="username" type="hidden" value={user?.username} />
        <button
          type="submit"
          className="text-white font-bold m-2 bg-blue-500 rounded p-2 w-fit"
        >
          Generate new token
        </button>
      </form>
    </div>
  );
};
export default Me;
