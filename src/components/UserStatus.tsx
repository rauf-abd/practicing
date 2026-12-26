import { type ChangeEventHandler } from "react";

export default function UserStatus({
  userId,
  isOnline,
  onChange,
}: {
  userId: number;
  isOnline: boolean;
  onChange: ChangeEventHandler;
}) {
  return (
    <div>
      <input
        type="checkbox"
        name="userStatus"
        id={"userStatus" + userId}
        checked={isOnline}
        onChange={onChange}
      />
      <label htmlFor={"userStatus" + userId}>
        User is {isOnline ? "online" : "offline"} now.
      </label>
    </div>
  );
}
