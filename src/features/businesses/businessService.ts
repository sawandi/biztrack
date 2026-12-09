
import { supabase } from "../../lib/supabase";
import type { Business, NewBusiness } from "../../types/business";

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

export async function deleteBusiness(id: string): Promise<void> {
  const { error } = await supabase
    .from("businesses")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}