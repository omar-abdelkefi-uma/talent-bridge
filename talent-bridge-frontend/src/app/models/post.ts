export interface Post {
  id: number;
  author: string;
  role: string;
  avatar: string;
  color: string;
  type: 'general' | 'opportunity' | 'tip';
  timeAgo: string;
  likes: number;
  comments: number;
  body: string;
  liked?: boolean;
}
