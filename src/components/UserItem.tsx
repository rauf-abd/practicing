import type { UserData } from "../models/user.model";
import Button from "./Button";
import UserProfile from "./UserProfile";
import UserStatus from "./UserStatus";

export default function User({
  user,
  onUserStatusChange,
  onRemoveUser,
}: {
  user: UserData;
  onUserStatusChange: (id: number) => void;
  onRemoveUser: (id: number) => void;
}) {
  return (
    <li
      style={{
        listStyle: "none",
        padding: "10px",
        border: "1px solid gray",
      }}
    >
      <UserProfile {...user}></UserProfile>
      <UserStatus
        userId={user.id}
        isOnline={user.active}
        onChange={() => onUserStatusChange(user.id)}
      ></UserStatus>
      <Button onClick={() => onRemoveUser(user.id)}>Remove</Button>
    </li>
  );
}
