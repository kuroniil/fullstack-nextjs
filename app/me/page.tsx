import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "../services/session";
import { getReadingListByUser } from "../services/users";
import { generateToken, setBlogAsRead } from "../actions/users";

const Me = async () => {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  const userFromDb = await getReadingListByUser(user.id);
  const token = userFromDb?.token;
  const readingList = userFromDb?.readingList;

  const unreadBlogs = readingList?.filter((b) => b.read === false);
  const readBlogs = readingList?.filter((b) => b.read === true);

  return (
    <div
      data-testid="user-profile"
      className="bg-gray-200 rounded p-5 flex flex-col gap-4"
    >
      <h2 className="text-2xl">My profile</h2>
      <div className="flex flex-col gap-2">
        <p data-testid="user-name">
          <b>Name:</b> {user?.name}
        </p>
        <p data-testid="user-username">
          <b>Username:</b> {user?.username}
        </p>
      </div>
      <hr className="border-gray-400" />
      <h2 data-testid="reading-list-section" className="text-xl">
        Reading List
      </h2>
      <div data-testid="unread-section">
        <h3 data-testid="empty-reading-list" className="text-lg">
          Unread ({unreadBlogs?.length})
        </h3>
        <span data-testid="no-unread-blogs">&nbsp;</span>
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
              <button data-testid="mark-read-button" type="submit">
                mark as read
              </button>
            </form>
          </div>
        ))}
      </div>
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
      <div data-testid="api-token-section">
        <h2 className="text-xl">API Token</h2>
        {token ? (
          <div
            data-testid="token-display"
            className="bg-gray-300 rounded p-5 flex flex-col gap-2"
          >
            <p>Current token:</p>
            <p data-testid="api-token">{token}</p>
          </div>
        ) : (
          <p data-testid="no-token-message">
            No token associated with user {user?.username}
          </p>
        )}
        <form action={generateToken}>
          <input name="username" type="hidden" value={user?.username} />
          <button
            data-testid="generate-token-button"
            type="submit"
            className="text-white font-bold m-2 bg-blue-500 rounded p-2 w-fit"
          >
            Generate new token
          </button>
        </form>
      </div>
    </div>
  );
};
export default Me;
