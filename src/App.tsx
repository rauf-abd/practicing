import Button from "./components/Button";
import Header from "./components/Header";
import type { UserProfileProps } from "./components/UserProfile";
import UserProfile from "./components/UserProfile";

const user:UserProfileProps = {
  info:{
    userName: 'Kele deli',
    role:'Developer',
    description: 'Front end developer with quite good skills'
  },
  stats:{
    projectCount:10,
    experience:'8 years'
  }
}

export default function App() {
  return (
    <>
    <Header>Header</Header>
    <UserProfile {...user}></UserProfile>
<Button>Click me</Button>
    </>
  )
}
