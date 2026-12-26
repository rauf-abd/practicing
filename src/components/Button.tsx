import type { MouseEventHandler } from "react";

export default function Button({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: MouseEventHandler<HTMLButtonElement>;
}) {
  return <button onClick={onClick}>{children}</button>;
}
