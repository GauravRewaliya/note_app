export interface Note {
  id: string;
  title: string;
  tags: string[];
  content: string;
  updated_at?: string;
  created_at?: string;
}
