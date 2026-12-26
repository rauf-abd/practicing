import Counter from "./components/Counter";
import Header from "./components/Header";
import Like from "./components/Like";
import Users from "./components/Users";

export default function App() {
  return (
    <>
      <Header>Header</Header>
      <Counter></Counter>
      <Like liked={false} likeCount={0} onClick={() => {}}></Like>

      <Users></Users>
    </>
  );
}
