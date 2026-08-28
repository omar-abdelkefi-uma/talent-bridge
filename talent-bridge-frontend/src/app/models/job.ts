export interface Job {
  id: number | string;
  title: string;
  company: string;
  location: string;
  type: string;
  tags: string[];
  salary: string;
  icon: string;
  saved?: boolean;
  applied?: boolean;
}
