import HomeView from "@/components/homeView";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import Image from "next/image";
import { redirect } from "next/navigation";

export default async function Home() {
  const session=await auth.api.getSession({
    headers:await headers(),
  })
  if(!session){
    redirect("/login")
  }
  return (
   <div>
    <HomeView/>
   </div>
  );
}
