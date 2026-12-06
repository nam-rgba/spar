export interface User {
  id: number;
  email: string;
  avatar?: string | null;
  name?: string | null;
  createdAt: Date;
}
