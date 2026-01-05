export interface Profile {
  id: string;
  email: string;
  name: string | null;
  phone: string | null;
  profile_picture: string | null;
  preferred_payment_method: string | null;
  language: string;
  premium_status: boolean;
  created_at: string;
  updated_at: string;
}

export interface Group {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
  template_type: string | null;
  creator_id: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface GroupMember {
  id: string;
  group_id: string;
  user_id: string;
  role: "admin" | "member";
  joined_at: string;
  is_active: boolean;
  profile?: Profile;
}

export type SplitType =
  | "equal"
  | "unequal"
  | "by_items"
  | "percentage"
  | "by_shares";

export interface Expense {
  id: string;
  group_id: string;
  description: string;
  amount: number;
  date: string;
  category: string | null;
  paid_by_user_id: string;
  receipt_url: string | null;
  split_type: SplitType;
  has_items: boolean;
  ocr_processed: boolean;
  receipt_raw_text: string | null;
  merchant_name: string | null;
  notes: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  paid_by?: Profile;
  items?: ExpenseItem[];
  splits?: ExpenseSplit[];
  is_public: boolean;
  share_token: string | null;
  expires_at: string | null;
  guest_participants?: GuestParticipant[];
}

export interface ExpenseItem {
  id: string;
  expense_id: string;
  item_name: string;
  item_price: number;
  quantity: number;
  category: string | null;
  notes: string | null;
  order_index: number | null;
  created_at: string;
  assignments?: ExpenseItemAssignment[];
}

export type ShareType = "full" | "equal_share" | "custom";

export interface ExpenseItemAssignment {
  id: string;
  expense_item_id: string;
  user_id: string;
  share_amount: number;
  share_type: ShareType;
  created_at: string;
  profile?: Profile;
}

export interface ExpenseSplit {
  id: string;
  expense_id: string;
  user_id: string;
  share_amount: number;
  percentage: number | null;
  source_item_id: string | null;
  is_paid: boolean;
  created_at: string;
  profile?: Profile;
  guest_participant_id: string | null;
  guest?: GuestParticipant;
}

export type SettlementStatus = "pending" | "confirmed" | "cancelled";

export interface Settlement {
  id: string;
  group_id: string;
  from_user_id: string;
  to_user_id: string;
  amount: number;
  payment_method: string | null;
  payment_proof_url: string | null;
  status: SettlementStatus;
  settled_at: string;
  confirmed_at: string | null;
  notes: string | null;
  created_at: string;
  from_user?: Profile;
  to_user?: Profile;
}

export interface Category {
  id: string;
  name: string;
  icon: string | null;
  color: string | null;
  is_default: boolean;
  created_by_user_id: string | null;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: string;
  title: string;
  message: string;
  is_read: boolean;
  related_entity_id: string | null;
  related_entity_type: string | null;
  created_at: string;
}

export interface GuestParticipant {
  id: string;
  expense_id: string;
  name: string;
  phone: string | null;
  email: string | null;
  created_at: string;
}