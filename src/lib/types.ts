export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';

export interface Column {
    id: string;
    title: string;
    position: number;
    created_at: string;
}

export interface Task {
    id: string;
    title: string;
    description: string | null;
    column_id: string;
    position: number;
    priority: Priority;
    created_at: string;
}

export interface DragItem {
    id: string;
    columnId: string;
    position: number;
    type: 'TASK' | 'COLUMN';
}
