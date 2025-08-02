import type { Task } from './task-types';

export const initialTasks: Task[] = [
  {
    id: 'task-1',
    description: 'Design the new landing page hero section',
    priority: 'High',
    category: 'Work',
    completed: false,
  },
  {
    id: 'task-2',
    description: 'Develop the authentication flow',
    priority: 'High',
    category: 'Work',
    completed: false,
  },
  {
    id: 'task-3',
    description: 'Pick up groceries from the store',
    priority: 'Medium',
    category: 'Shopping',
    completed: false,
  },
  {
    id: 'task-4',
    description: 'Call the dentist to schedule an appointment',
    priority: 'Low',
    category: 'Personal',
    completed: true,
  },
  {
    id: 'task-5',
    description: 'Finalize Q3 marketing report',
    priority: 'Medium',
    category: 'Work',
    completed: false,
  },
  {
    id: 'task-6',
    description: 'Buy a birthday gift for Sarah',
    priority: 'Medium',
    category: 'Shopping',
    completed: false,
  },
  {
    id: 'task-7',
    description: 'Plan the weekend trip',
    priority: 'High',
    category: 'Personal',
    completed: false,
  },
  {
    id: 'task-8',
    description: 'Organize the "Other" category tasks',
    priority: 'Low',
    category: 'Other',
    completed: false,
  },
];
