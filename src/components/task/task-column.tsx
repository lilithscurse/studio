'use client';

import { useState } from 'react';
import { type Task, type Category } from './task-types';
import { TaskCard } from './task-card';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Folder } from 'lucide-react';

interface TaskColumnProps {
  category: Category;
  tasks: Task[];
  onDrop: (category: Category) => void;
  onDragStart: (taskId: string) => void;
  onTaskCompletionToggle: (taskId: string) => void;
  draggedTaskId: string | null;
  isDragging: boolean;
}

export function TaskColumn({ category, tasks, onDrop, onDragStart, onTaskCompletionToggle, draggedTaskId, isDragging }: TaskColumnProps) {
  const [isOver, setIsOver] = useState(false);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOver(false);
  };
  
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    onDrop(category);
    setIsOver(false);
  };

  return (
    <Card 
      className={cn(
        "flex flex-col h-full transition-colors duration-300",
        isOver ? 'bg-secondary' : 'bg-card',
        isDragging && !isOver ? 'border-dashed' : ''
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <CardHeader className="flex flex-row items-center justify-between p-4 border-b">
        <div className="flex items-center gap-2">
          <Folder className="w-5 h-5 text-muted-foreground" />
          <CardTitle className="text-lg font-semibold">{category}</CardTitle>
        </div>
        <span className="text-sm font-medium bg-secondary text-secondary-foreground rounded-full px-2 py-0.5">
          {tasks.length}
        </span>
      </CardHeader>
      <CardContent className="p-2 flex-1">
        <ScrollArea className="h-full pr-2">
            <div className="flex flex-col gap-3">
            {tasks.map((task) => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onDragStart={onDragStart} 
                  onToggleCompletion={onTaskCompletionToggle}
                  draggedTaskId={draggedTaskId}
                />
            ))}
            {tasks.length === 0 && (
                <div className="flex items-center justify-center text-sm text-muted-foreground h-24 rounded-md border-2 border-dashed">
                <p>Drop tasks here</p>
                </div>
            )}
            </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
