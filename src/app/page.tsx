import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Auth from "@/components/Auth";
import Lobby from "@/components/Lobby";

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return <Auth />;
  const { data: profile } = await supabase.from("profiles").select("display_name").eq("id", user.id).maybeSingle();
  return <Lobby displayName={profile?.display_name || user.email?.split("@")[0] || "Commander"} />;
}
