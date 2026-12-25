import React, { type MouseEventHandler } from "react";
import Button from "./Button";

export default function Like({
  liked,
  likeCount,
  onClick,
}: {
  liked: boolean;
  likeCount: number;
  onClick: MouseEventHandler;
}) {
  return (
    <Button onClick={onClick}>
      {liked ? "Unlike" : "Like"} <span>{likeCount}</span>
    </Button>
  );
}
