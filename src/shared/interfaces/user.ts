import { Rating } from "./rating";

export interface User {
  id: string;
  name: string;
  username: string;
  avatar_url: string;
  email: string;
  created_at: Date;

  ratings?: Rating[];
}