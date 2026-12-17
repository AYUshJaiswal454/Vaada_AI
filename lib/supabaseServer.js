import { createClient } from "@supabase/supabase-js";

// Creates a Supabase client on the server that acts AS the logged-in user.
// The user's JWT is forwarded, so Row Level Security still applies.
export async function getUserClient(request) {
  const auth = request.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token || token === "undefined") {
    return { error: "Not logged in", status: 401 };
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      global: { headers: { Authorization: `Bearer ${token}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    }
  );

  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data?.user) {
    return { error: "Session expired. Please log in again.", status: 401 };
  }
  return { supabase, user: data.user };
}
