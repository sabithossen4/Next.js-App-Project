"use client";

import { useSession } from "next-auth/react";

export default function UserInfo() {
  const session = useSession();
  return (
    <div>
      <p>{JSON.stringify(session)}</p>
      <p className="font-bold text-xl">FROM SERVER COMPONENT</p>
        {JSON.stringify(session)}
    </div>
  );
}