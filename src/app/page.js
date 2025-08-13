import LoginButton from "@/components/LoginButton";
import UserInfo from "@/components/UserInfo";
import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/route";

export default async function Home() {
  const session = await getServerSession(authOptions)
  return (
   <div>
    <main className="text-center text-2xl">
      <h2>This is Home Page</h2>
      <br/>
      <LoginButton/>
      <br/>
      <p className="font-bold text-xl">FROM CLIENT COMPONENT</p>
      <UserInfo/>
    </main>
   </div>
  );
}
