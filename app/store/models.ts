export interface Product {
  id: number;
  name: string;
  price: number;
  category: [];
  poster: string;
}

export interface ProductPayload {
  id?: number
  name: string
  price: number
  category: number[]
  image_url: string[]
  poster: string
  second_poster: string
  about: string
  release_date: string
  youtube_video: string
  publisher: number
}

export interface orderProduct {
  id: number;
  name: string;
  stock:number;
  price:number;
  poster:string;
}

export interface Category {
  id: number;
  name: string;
}

export interface Order {
  id: number;
  user_id: number;
  tel_phone:number;
  status:string
}

export interface OrderItem {
  id: number;
  stock: number;
  price: number;
  name: string;
  url:string;
  create_date:string
  total:number
}
 
export interface OrderDetail extends Order {
  items: OrderItem[];
}

export type UserRole = "user" | "admin";
 
export interface User {
  id: number;
  password: string;
  name: string;
}

export interface RegisterBody {
  email: string;
  password: string;
  name: string;
}

export interface LoginBody {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}