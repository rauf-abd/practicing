import { type ChangeEventHandler } from "react";

export default function UserStatus({
  isOnline,
  onChange,
}: {
  isOnline: boolean;
  onChange: ChangeEventHandler;
}) {
  return (
    <div>
      <input
        type="checkbox"
        name="userStatus"
        id="userStatus"
        checked={isOnline}
        onChange={onChange}
      />
      <label>User is {isOnline ? "online" : "offline"} now.</label>
    </div>
  );
}
