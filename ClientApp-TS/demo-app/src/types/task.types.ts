export const inputTypes = ['checkbox', 'submit', 'color', 'date', 'number', 'search', 'text'];
export type InputType = (typeof inputTypes)[number];

export type Priority = 'important' | 'default' | 'low';
export type Task =  {
    id: number;
    title: string;
    completed: boolean;
    priority: Priority;
    userId: number;
    dueDate: Date | null;
    labels?: string[];
}