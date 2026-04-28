export type Task = {
  id: string;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  dueDate: Date | null;
  category: string | null;
  completed: boolean;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
};
