import { TaskBoard } from '@/components/task/task-board';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 flex flex-col p-4 md:p-6 lg:p-8">
        <TaskBoard />
      </main>
    </div>
  );
}
