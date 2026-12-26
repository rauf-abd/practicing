import { useState } from "react";
import UsersData from "../../data/users";
import type { UserData } from "../models/user.model";
import UserStatus from "./UserStatus";
import Button from "./Button";
import UserProfile from "./UserProfile";

const defaultUser = {
  id: Math.random() * 100,
  username: "johndoe",
  email: "john.doe@example.com",
  name: { first: "John", last: "Doe" },
  age: 32,
  role: "admin",
  active: true,
  created: "2023-01-15",
  info: {
    userName: "John Doe",
    role: "Senior Administrator",
    description: "Experienced administrator managing company operations.",
  },
  stats: {
    projectCount: 12,
    experience: "8 years",
  },
};

export default function Users() {
  const [users, setUsers] = useState<UserData[]>(UsersData.users);

  function changeUserStatus(id: number) {
    setUsers((prevUsers) => {
      return prevUsers.map((user) =>
        user.id === id ? { ...user, active: !user.active } : user,
      );
    });
  }

  function removeUser(id: number) {
    setUsers((prevUsers) => {
      return prevUsers.filter((user) => user.id !== id);
    });
  }

  function addUser() {
    setUsers((prevUsers) => [defaultUser, ...prevUsers]);
  }

  function User({ user }: { user: UserData }) {
    return (
      <li
        key={user.id}
        style={{
          listStyle: "none",
          padding: "10px",
          border: "1px solid gray",
        }}
      >
        <UserProfile {...user}></UserProfile>
        <UserStatus
          isOnline={user.active}
          onChange={() => changeUserStatus(user.id)}
        ></UserStatus>
        <Button onClick={() => removeUser(user.id)}>Remove</Button>
      </li>
    );
  }

  return (
    <div>
      <h2>Users</h2>
      <Button onClick={addUser}>Add user</Button>
      <ul style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
        {users.map((user) => (
          <User user={user}></User>
        ))}
      </ul>
    </div>
  );
}
