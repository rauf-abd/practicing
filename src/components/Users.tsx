import { useState } from "react";
import UsersData from "../../data/users";
import type { UserData } from "../models/user.model";
import Button from "./Button";
import UserAdd from "./UserAdd";
import UserItem from "./UserItem";

export default function Users() {
  const [users, setUsers] = useState<UserData[]>(UsersData.users);
  const [isUserAdding, setUserAdding] = useState<boolean>(false);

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

  function addUser(user: UserData) {
    setUsers((prevUsers) => [user, ...prevUsers]);
  }

  return (
    <div>
      <h2>Users</h2>

      {/* <Button onClick={addUser}>Add user</Button> */}
      <Button onClick={() => setUserAdding(!isUserAdding)}>
        {!isUserAdding ? "Add user" : "Cancel adding"}
      </Button>

      {isUserAdding && <UserAdd onSubmit={addUser}></UserAdd>}

      <ul style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
        {users.map((user) => (
          <UserItem
            key={user.id}
            user={user}
            onUserStatusChange={changeUserStatus}
            onRemoveUser={removeUser}
          ></UserItem>
        ))}
      </ul>
    </div>
  );
}
