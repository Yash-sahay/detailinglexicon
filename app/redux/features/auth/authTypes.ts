export interface User {
  id: number;
  name: string;
  email: string;
  role_id: number;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}
