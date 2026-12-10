import { notFound } from "next/navigation";
import { getCurrentUser } from "../services/session";
import { getUserWithBlogs } from "../services/users";
import { generateToken } from "../actions/users";

const Me = async () => {
  const user = await getCurrentUser();
  if (!user) {
    notFound();
  }
  const userFromDb = await getUserWithBlogs(user.username);
  const token = userFromDb?.token;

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
      <h2 className="text-2xl">API Token</h2>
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
