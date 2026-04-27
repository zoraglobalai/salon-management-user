export type UserRole = "admin" | "owner" | "manager";
export type BusinessRole = "OWNER" | "MANAGER";
export type UserMode = "OPERATOR" | "MONITOR";

export type AuthUser = {
  id?: string;
  tenant_id: string | null;
  user_id: string;
  branch_id: string | null;
  type: UserRole;
  role?: BusinessRole;
  mode?: UserMode;
  email: string;
  full_name: string;
  tenant_name?: string;
  branch_name?: string;
};

export type ApiListResponse<T> = {
  items: T[];
};

export type DashboardMetrics = Record<string, number>;

export type ResourceItem = Record<string, string | number | boolean | null>;
