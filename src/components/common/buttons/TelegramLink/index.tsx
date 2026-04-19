import React from "react";

interface Props {
  username?: string;
}

const TelegramLink = ({ username }: Props) =>
  username ? (
    <a target="_blank" rel="noopener noreferrer" href={`https://t.me/${username}`}>
      {username}
    </a>
  ) : (
    <></>
  );

export default TelegramLink;
