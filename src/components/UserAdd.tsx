import { useState } from "react";
import Button from "./Button";
import type { UserData } from "../models/user.model";

const defaultUser = {
  id: 0,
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

export default function UserAdd({
  onSubmit,
}: {
  onSubmit: (value: UserData) => void;
}) {
  const [value, setValue] = useState("");

  function handleOnSubmit() {
    onSubmit({
      ...defaultUser,
      id: Math.random() * 100,
      info: { ...defaultUser.info, userName: value },
    });
  }

  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(() => e.target.value)}
      />
      <Button onClick={() => handleOnSubmit()}>Submit</Button>
    </div>
  );
}
