
import { supabase } from "../../lib/supabase";
import type { Profile } from "../../types/profiles";

/**
 * Retrieves a user's profile from the Supabase profiles table.
 *
 * Fetches the profile matching the provided user ID.
 * Expects exactly one matching record.
 *
 * @param userId - ID of the authenticated user.
 * @returns The user's profile information.
 * @throws Error if the profile cannot be retrieved.
 */
export async function getProfile(
  userId: string,
): Promise<Profile> {
  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, created_at")
    .eq("id", userId)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
