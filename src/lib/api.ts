import { supabase } from './supabase';
import { Task, Column } from './types';

// Helper to invoke functions
async function invoke<T>(functionName: string, body: any): Promise<T> {
    const { data, error } = await supabase.functions.invoke(functionName, {
        body,
    });

    if (error) {
        console.error(`Error invoking ${functionName}:`, error);
        if ('context' in error && error.context instanceof Response) {
            error.context.text().then((body: string) => {
                console.error('Error body:', body);
            });
        }
        throw error;
    }

    return data as T;
}

export const api = {
    createTask: (title: string, column_id: string, description?: string, priority?: string) =>
        invoke<Task>('create-task', { title, column_id, description, priority }),

    updateTask: (id: string, updates: Partial<Task>) =>
        invoke<Task>('update-task', { id, ...updates }),

    deleteTask: (id: string) =>
        invoke<{ success: true }>('delete-task', { id }),

    reorderTask: (items: { id: string; position: number; column_id: string }[]) =>
        invoke<Task[]>('reorder-task', { items }),

    createColumn: (title: string) =>
        invoke<Column>('create-column', { title }),

    updateColumn: (id: string, title: string) =>
        invoke<Column>('update-column', { id, title }),

    deleteColumn: (id: string) =>
        invoke<{ success: true }>('delete-column', { id }),

    reorderColumn: (items: { id: string; position: number }[]) =>
        invoke<Column[]>('reorder-column', { items }),

    // Load initial data (we can use direct DB query for initial load for speed, but instructions said edge functions for CRUD)
    // For loading, typically we just fetch from DB directly using the client.
    getBoardData: async () => {
        const [cols, tasks] = await Promise.all([
            supabase.from('columns').select('*').order('position'),
            supabase.from('tasks').select('*').order('position')
        ]);

        if (cols.error) throw cols.error;
        if (tasks.error) throw tasks.error;

        return { columns: cols.data as Column[], tasks: tasks.data as Task[] };
    }
};
