'use client';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Filter, Eye, EyeOff } from 'lucide-react';
import type { Priority } from './task-types';
import { PRIORITIES } from './task-types';

interface TaskFiltersProps {
  priority: Priority[];
  setPriority: (priority: Priority[]) => void;
  showCompleted: boolean;
  setShowCompleted: (show: boolean) => void;
}

export function TaskFilters({
  priority,
  setPriority,
  showCompleted,
  setShowCompleted,
}: TaskFiltersProps) {
  const handlePriorityChange = (p: Priority) => {
    setPriority(
      priority.includes(p) ? priority.filter((item) => item !== p) : [...priority, p]
    );
  };

  return (
    <div className="flex items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">
            <Filter className="-ml-1 mr-2 h-4 w-4" />
            Filter
            {priority.length > 0 && (
                <span className="ml-2 rounded-full bg-primary px-2 text-xs text-primary-foreground">
                    {priority.length}
                </span>
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end">
          <DropdownMenuLabel>Filter by priority</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {PRIORITIES.map((p) => (
            <DropdownMenuCheckboxItem
              key={p}
              checked={priority.includes(p)}
              onCheckedChange={() => handlePriorityChange(p)}
            >
              {p}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
       <Button variant="outline" size="icon" onClick={() => setShowCompleted(!showCompleted)} title={showCompleted ? 'Hide completed' : 'Show completed'}>
        {showCompleted ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
      </Button>
    </div>
  );
}
