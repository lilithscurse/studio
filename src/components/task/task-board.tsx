'use client';

import { useState, useMemo, useCallback } from 'react';
import { CATEGORIES, type Task, type Category, type Priority } from './task-types';
import { initialTasks } from './data';
import { TaskColumn } from './task-column';
import { AddTaskDialog } from './add-task-dialog';
import { TaskFilters } from './task-filters';
import { ThemeToggle } from '../theme-toggle';
import { ListChecks } from 'lucide-react';

export function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filters, setFilters] = useState<{ priority: Priority[] }>({ priority: [] });
  const [showCompleted, setShowCompleted] = useState(true);
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);

  const addTask = (task: Omit<Task, 'id' | 'completed'>) => {
    const newTask: Task = {
      ...task,
      id: `task-${Date.now()}`,
      completed: false,
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const updateTask = (updatedTask: Task) => {
    setTasks((prevTasks) => prevTasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)));
  };
  
  const handleDragStart = (taskId: string) => {
    setDraggedTaskId(taskId);
  };

  const handleDrop = (category: Category) => {
    if (!draggedTaskId) return;

    const taskToMove = tasks.find((task) => task.id === draggedTaskId);
    if (taskToMove && taskToMove.category !== category) {
      updateTask({ ...taskToMove, category });
    }
    setDraggedTaskId(null);
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const priorityMatch = filters.priority.length === 0 || filters.priority.includes(task.priority);
      const completedMatch = showCompleted || !task.completed;
      return priorityMatch && completedMatch;
    });
  }, [tasks, filters, showCompleted]);

  const toggleTaskCompletion = useCallback((taskId: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  return (
    <div className="flex flex-col h-full w-full">
       <header className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-3">
          <ListChecks className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Taskify</h1>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <TaskFilters
            priority={filters.priority}
            setPriority={(priority) => setFilters((f) => ({ ...f, priority }))}
            showCompleted={showCompleted}
            setShowCompleted={setShowCompleted}
          />
          <AddTaskDialog onAddTask={addTask} />
          <ThemeToggle />
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {CATEGORIES.map((category) => (
          <TaskColumn
            key={category}
            category={category}
            tasks={filteredTasks.filter((task) => task.category === category)}
            onDrop={handleDrop}
            onDragStart={handleDragStart}
            onTaskCompletionToggle={toggleTaskCompletion}
            draggedTaskId={draggedTaskId}
            isDragging={!!draggedTaskId}
          />
        ))}
      </div>
    </div>
  );
}
