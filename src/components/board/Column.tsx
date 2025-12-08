import { SortableContext, useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { useMemo } from "react"
import { Column as ColumnType, Task } from "@/lib/types"
import { TaskCard } from "./TaskCard"
import { Button } from "@/components/ui/button"
import { GripVertical, MoreVertical, Plus, Trash, Pencil } from "lucide-react"
import { cn } from "@/lib/utils"

interface ColumnProps {
    column: ColumnType
    tasks: Task[]
    onDeleteColumn: (id: string) => void
    onUpdateColumn: (id: string) => void
    onDeleteTask: (taskId: string) => void
    onCreateTask: (columnId: string) => void
    onEditTask: (task: Task) => void
}

export function Column({
    column,
    tasks,
    onDeleteColumn,
    onUpdateColumn,
    onDeleteTask,
    onCreateTask,
    onEditTask
}: ColumnProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: column.id,
        data: {
            type: "COLUMN",
            column,
        },
    })

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    }

    const tasksIds = useMemo(() => tasks.map((t) => t.id), [tasks])

    if (isDragging) {
        return (
            <div
                ref={setNodeRef}
                style={style}
                className="w-[350px] shrink-0 opacity-50 border-2 border-primary/20 rounded-3xl h-[500px] bg-secondary/50"
            />
        )
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="w-[350px] shrink-0 flex flex-col h-full max-h-full rounded-3xl bg-white dark:bg-slate-300 border-transparent p-6 shadow-sm"
        >
            <div
                {...attributes}
                {...listeners}
                className="flex items-center justify-between mb-4 cursor-grab active:cursor-grabbing p-2 rounded-md hover:bg-secondary/50 group"
            >
                <div className="flex items-center gap-2 font-bold text-lg light:text-white dark:text-black">
                    <span className="bg-primary/10 px-2 py-1 rounded text-sm light:text-white dark:text-white">{tasks.length}</span>
                    {column.title}
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={(e: React.MouseEvent) => { e.stopPropagation(); onUpdateColumn(column.id) }}>
                        <Pencil className="w-3 h-3" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-6 w-6 hover:text-destructive" onClick={(e: React.MouseEvent) => { e.stopPropagation(); onDeleteColumn(column.id) }}>
                        <Trash className="w-3 h-3" />
                    </Button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto flex flex-col gap-3 min-h-[100px]"
            >
                <SortableContext items={tasksIds}>
                    {tasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onDelete={onDeleteTask}
                            onEdit={onEditTask}
                        />
                    ))}
                </SortableContext>
                {tasks.length === 0 && (
                    <div className="h-full flex items-center justify-center text-muted-foreground text-sm border-2 border-dashed border-secondary rounded-lg p-4">
                        No tasks here yet
                    </div>
                )}
            </div>

            <Button
                variant="ghost"
                className="w-full mt-4 justify-start text-muted-foreground hover:text-primary"
                onClick={() => onCreateTask(column.id)}
            >
                <Plus className="w-4 h-4 mr-2" />
                Add Task
            </Button>
        </div>
    )
}
