export type Business = {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  currency: string;
};

export type NewBusiness = {
  name: string;
  description: string;
  currency: string;
};