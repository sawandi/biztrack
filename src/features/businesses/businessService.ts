
import { supabase } from "../../lib/supabase";
import type { Business, NewBusiness } from "../../types/business";

/**
 * Retrieves all businesses belonging to the authenticated user.
 *
 * Results are ordered by creation date, with the oldest businesses first.
 * Row Level Security (RLS) ensures users can only retrieve their own businesses.
 *
 * @returns List of businesses, or an empty array if no records exist.
 * @throws Error if the database query fails.
 */
export async function getBusinesses(): Promise<Business[]> {
  const { data, error } = await supabase
    .from("businesses")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

/**
 * Creates a new business for the currently authenticated user.
 *
 * Retrieves the authenticated user's ID and associates it with the new
 * business through the user_id column.
 *
 * @param newBusiness - Business details to insert.
 * @returns The newly created business record.
 * @throws Error if the user is not authenticated or the database operation fails.
 */
export async function addBusiness(
  newBusiness: NewBusiness,
): Promise<Business> {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) {
    throw new Error(userError.message);
  }

  if (!user) {
    throw new Error("You must be signed in to add a business.");
  }

  const { data, error } = await supabase
    .from("businesses")
    .insert({
      ...newBusiness,
      user_id: user.id,
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

/**
 * Updates the details of an existing business.
 *
 * Only the specified business fields are updated.
 * Row Level Security (RLS) ensures users can only update their own businesses.
 *
 * @param id - ID of the business to update.
 * @param updates - Updated business details.
 * @returns The updated business record.
 * @throws Error if the database operation fails.
 */
export async function updateBusiness(
  id: string,
  updates: NewBusiness,
): Promise<Business> {
  const { data, error } = await supabase
    .from("businesses")
    .update({
      name: updates.name,
      description: updates.description,
      currency: updates.currency,
    })
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

/**
 * Deletes an existing business.
 *
 * Businesses with existing transactions cannot be deleted because the
 * database foreign key constraint protects their associated financial records.
 * Row Level Security (RLS) ensures users can only delete their own businesses.
 *
 * @param id - ID of the business to delete.
 * @throws Error if the database operation fails or deletion is restricted.
 */
export async function deleteBusiness(id: string): Promise<void> {
  const { error } = await supabase
    .from("businesses")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}
