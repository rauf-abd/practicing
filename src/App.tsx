import Counter from "./components/Counter";
import Header from "./components/Header";
import Like from "./components/Like";
import type { UserProfileProps } from "./components/UserProfile";
import UserProfile from "./components/UserProfile";
import Users from "./components/Users";
import UserStatus from "./components/UserStatus";

const user: UserProfileProps = {
  info: {
    userName: "Kele deli",
    role: "Developer",
    description: "Front end developer with quite good skills",
  },
  stats: {
    projectCount: 10,
    experience: "8 years",
  },
};

export default function App() {
  return (
    <>
      <Header>Header</Header>
      <UserProfile {...user}></UserProfile>
      <Counter></Counter>
      <Like liked={false} likeCount={0} onClick={() => {}}></Like>
      <UserStatus isOnline={true} onChange={() => {}}></UserStatus>

      <Users></Users>
    </>
  );
}
