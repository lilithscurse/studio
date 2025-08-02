'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Plus, Wand2, Loader2 } from 'lucide-react';
import type { Task, Category, Priority } from './task-types';
import { CATEGORIES, PRIORITIES } from './task-types';
import { suggestTaskCategory } from '@/ai/flows/suggest-task-category';
import { suggestTaskPriority } from '@/ai/flows/suggest-task-priority';

interface AddTaskDialogProps {
  onAddTask: (task: Omit<Task, 'id' | 'completed'>) => void;
}

const formSchema = z.object({
  description: z.string().min(3, 'Description must be at least 3 characters long.'),
  category: z.enum(CATEGORIES, { required_error: 'Please select a category.' }),
  priority: z.enum(PRIORITIES, { required_error: 'Please select a priority.' }),
});

export function AddTaskDialog({ onAddTask }: AddTaskDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSuggestingCategory, setIsSuggestingCategory] = useState(false);
  const [isSuggestingPriority, setIsSuggestingPriority] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    onAddTask(values);
    form.reset();
    setIsOpen(false);
    toast({
      title: 'Task added!',
      description: 'Your new task has been added to the board.',
    });
  };

  const handleSuggestCategory = async () => {
    const description = form.getValues('description');
    if (!description) {
      form.setError('description', { message: 'Please enter a description first.' });
      return;
    }
    setIsSuggestingCategory(true);
    try {
      const result = await suggestTaskCategory({ taskDescription: description });
      const suggested = result.suggestedCategory;
      // Check if the suggested category is one of the predefined categories
      const validCategory = CATEGORIES.find(c => c.toLowerCase() === suggested.toLowerCase());
      form.setValue('category', validCategory || 'Other', { shouldValidate: true });
    } catch (error) {
      toast({ variant: 'destructive', title: 'AI Suggestion Failed', description: 'Could not suggest a category.' });
    } finally {
      setIsSuggestingCategory(false);
    }
  };
  
  const handleSuggestPriority = async () => {
    const description = form.getValues('description');
    if (!description) {
      form.setError('description', { message: 'Please enter a description first.' });
      return;
    }
    setIsSuggestingPriority(true);
    try {
      const result = await suggestTaskPriority({ description });
      form.setValue('priority', result.priority, { shouldValidate: true });
    } catch (error) {
      toast({ variant: 'destructive', title: 'AI Suggestion Failed', description: 'Could not suggest a priority.' });
    } finally {
      setIsSuggestingPriority(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="-ml-1 mr-2 h-4 w-4" />
          Add Task
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Add a new task</DialogTitle>
          <DialogDescription>
            Fill in the details below. Use the magic wand to get AI-powered suggestions.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Task Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Buy milk and eggs" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <div className="flex items-center gap-2">
                       <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {CATEGORIES.map((cat) => (
                            <SelectItem key={cat} value={cat}>
                              {cat}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Button type="button" variant="outline" size="icon" onClick={handleSuggestCategory} disabled={isSuggestingCategory}>
                        {isSuggestingCategory ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                      </Button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="priority"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Priority</FormLabel>
                     <div className="flex items-center gap-2">
                      <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select priority" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {PRIORITIES.map((p) => (
                            <SelectItem key={p} value={p}>
                              {p}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                       <Button type="button" variant="outline" size="icon" onClick={handleSuggestPriority} disabled={isSuggestingPriority}>
                        {isSuggestingPriority ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                      </Button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter>
                <DialogClose asChild>
                    <Button type="button" variant="ghost">Cancel</Button>
                </DialogClose>
                <Button type="submit">Add Task</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
