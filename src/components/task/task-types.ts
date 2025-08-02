export type Priority = 'Low' | 'Medium' | 'High';

export const PRIORITIES: Priority[] = ['Low', 'Medium', 'High'];

export type Category = 'Work' | 'Personal' | 'Shopping' | 'Other';

export const CATEGORIES: Category[] = ['Work', 'Personal', 'Shopping', 'Other'];

export interface Task {
  id: string;
  description: string;
  priority: Priority;
  category: Category;
  completed: boolean;
}
