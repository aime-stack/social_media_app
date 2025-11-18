export type INavLink = {
  imgURL: string;
  route: string;
  label: string;
};

export type IUpdateUser = {
  userId: string;
  name: string;
  bio: string;
  imageId: string;
  imageUrl: URL | string;
  file: File[];
};

export type INewPost = {
  userId: string;
  caption: string;
  file: File[];
  location?: string;
  tags?: string;
};

export type IUpdatePost = {
  postId: string;
  caption: string;
  imageId: string;
  imageUrl: URL;
  file: File[];
  location?: string;
  tags?: string;
};

export type IUser = {
  id: string;
  name: string;
  username: string;
  email: string;
  imageUrl: string;
  bio: string;
};

export type INewUser = {
  name: string;
  email: string;
  username: string;
  password: string;
};

export type IComment = {
  $id: string;
  postId: string;
  userId: string;
  text: string;
  $createdAt: string;
  $updatedAt?: string;
  user?: IUser;
};

export type INewComment = {
  postId: string;
  userId: string;
  text: string;
};

export type IUpdateComment = {
  commentId: string;
  text: string;
};

export type IAd = {
  $id: string;
  userId: string;
  postId?: string;
  type: "post" | "product";
  status: "active" | "paused" | "completed" | "pending";
  budget: number;
  spent: number;
  duration: number;
  startDate: string;
  endDate: string;
  targetAudience?: string;
  productName?: string;
  productDescription?: string;
  productPrice?: number;
  productImageUrl?: string;
  productLink?: string;
  impressions: number;
  clicks: number;
  $createdAt: string;
  $updatedAt?: string;
  user?: IUser;
  post?: any;
};

export type INewAd = {
  userId: string;
  postId?: string;
  type: "post" | "product";
  budget: number;
  duration: number;
  startDate: string;
  endDate: string;
  targetAudience?: string;
  productName?: string;
  productDescription?: string;
  productPrice?: number;
  productImageUrl?: string;
  productLink?: string;
};

export type IBoostPost = {
  postId: string;
  userId: string;
  budget: number;
  duration: number;
};