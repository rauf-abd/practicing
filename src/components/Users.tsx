import UsersData, { type UserData } from "../../data/users";

export default function Users() {
  const users: UserData[] = UsersData.users;

  return (
    <div>
      <ul>
        {users.map((user) => {
          return <li key={user.id}>{user.username}</li>;
        })}
      </ul>
    </div>
  );
}
