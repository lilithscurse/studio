'use client';

import type { Task } from './task-types';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { GripVertical } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onDragStart: (taskId: string) => void;
  onToggleCompletion: (taskId: string) => void;
  draggedTaskId: string | null;
}

const priorityStyles = {
  High: 'bg-red-500/20 text-red-700 dark:text-red-400 border-red-500/30',
  Medium: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-500/30',
  Low: 'bg-green-500/20 text-green-700 dark:text-green-400 border-green-500/30',
};

export function TaskCard({ task, onDragStart, onToggleCompletion, draggedTaskId }: TaskCardProps) {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('taskId', task.id);
    onDragStart(task.id);
  };
  
  const isBeingDragged = task.id === draggedTaskId;

  return (
    <Card
      draggable
      onDragStart={handleDragStart}
      className={cn(
        "cursor-grab active:cursor-grabbing transition-all duration-200 relative",
        task.completed ? 'opacity-50' : 'opacity-100',
        isBeingDragged ? 'scale-105 shadow-xl rotate-2 z-50' : 'shadow-sm'
      )}
    >
      <CardContent className="p-3 flex items-start gap-3">
        <GripVertical className="h-5 w-5 mt-1 text-muted-foreground shrink-0" />
        <div className="flex-1 flex flex-col gap-2">
            <div className="flex items-center gap-2">
                <Checkbox
                    id={`task-${task.id}`}
                    checked={task.completed}
                    onCheckedChange={() => onToggleCompletion(task.id)}
                    aria-label={`Mark task as ${task.completed ? 'incomplete' : 'complete'}`}
                />
                <label
                    htmlFor={`task-${task.id}`}
                    className={cn(
                        "flex-1 text-sm text-card-foreground transition-all",
                        task.completed ? 'line-through text-muted-foreground' : ''
                    )}
                >
                    {task.description}
                </label>
            </div>
            <div className="flex items-center">
                <Badge variant="outline" className={cn("text-xs", priorityStyles[task.priority])}>
                {task.priority}
                </Badge>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
