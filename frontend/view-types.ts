import type { Types } from "mongoose";


type ObjectId = string | Types.ObjectId;

export interface Role {
  id: string;
  title: string;
  permissions: string[];
  description?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Company {
  _id: ObjectId;
  id: string;
  slug: string;
  name: string;
  logo?: string;
  address?: string;
  description?: string;
  email?: string;
  phone?: string;
  size?: string;
  website?: string;
}

interface Person {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  avatar?: string;
  status: string;
  createdAt?: Date;
}

export interface User extends Person {
  statusOnline?: string;
  cvFile?: string;
  acceptFriends: string[];
}

export interface FriendUser extends User {
  inforFriend: { room_chat_id: string };
}

export interface Account extends Person {
  company_id?: Company | null;
  role_id?: string;
  role?: Role | null;
}

export interface Category {
  id: string;
  slug: string;
  title: string;
  children?: Category[];
  parent_id?: string;
  status?: string;
  position?: number;
  thumbnail?: string;
  description?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Job {
  _id: ObjectId;
  id: string;
  slug: string;
  title: string;
  description?: string;
  location?: string;
  type?: string;
  experience?: string;
  thumbnail?: string;
  category?: string;
  company_id?: Company | null;
  skill: string[];
  salaryMin: number;
  salaryMax: number;
  featured?: string | number;
  status: string;
  deleted: boolean;
  savedJob?: boolean;
  position?: number;
  accountFullName?: string;
  createdAt?: Date;
  updatedAt?: Date;
  createdBy?: { createAt?: Date; accountFullName?: string };
  updatedBy: { updatedAt?: Date; accountFullName?: string }[];
}

export interface Application {
  _id: ObjectId;
  jobId?: Job | null;
  userId?: User | null;
  status: string;
  createdAt: Date;
  cvUrl?: string;
  coverLetter?: string;
}

export interface PaginationState {
  page: number;
  totalPage: number;
  limitItem: number;
  skipItem: number;
}

export interface FilterOption {
  name: string;
  selected?: boolean;
}

export interface StatusFilter {
  name: string;
  status: string;
  class?: string;
}

export interface FlashMessages {
  success?: string | string[];
  error?: string | string[];
}

export interface ClientViewProps {
  pageTitle?: string;
  keyword?: string;
  user?: User;
  layoutProductsCategory?: Category[];
  miniSavedJobs?: { totalSavedJobs: number };
}

export interface AdminViewProps {
  title?: string;
  user: Account;
  role: Role;
  prefixAdmin: string;
  currentUrl?: string;
}

export interface ChatMessage {
  user_id: string;
  userInfo: Pick<User, "fullName">;
  content?: string;
  images: string[];
}

export interface ChatRoom {
  id: string;
  avatar?: string;
  title?: string;
  users?: { user_id: string; role?: string }[];
}

export interface ChatFriend {
  user_id: string;
  infoFriend: Pick<User, "fullName" | "statusOnline">;
}
