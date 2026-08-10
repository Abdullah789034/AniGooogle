import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Task } from './task.model'; // Relative import to task.model.ts in the same folder

@Resolver(() => Task)
export class TasksResolver {
  private tasks: Task[] = [{ id: '1', title: 'Learn Next.js & NestJS' }];

  @Query(() => [Task], { name: 'getTasks' })
  getTasks(): Task[] {
    return this.tasks;
  }

  @Mutation(() => Task)
  addTask(@Args('title') title: string): Task {
    const newTask = { id: Date.now().toString(), title };
    this.tasks.push(newTask);
    return newTask;
  }
}