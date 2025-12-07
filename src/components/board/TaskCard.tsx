import { Task } from "@/lib/types"
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trash, GripVertical, Pencil } from "lucide-react"

interface TaskCardProps {
    task: Task
    onDelete: (id: string) => void
    onEdit: (task: Task) => void
}

export function TaskCard({ task, onDelete, onEdit }: TaskCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: task.id,
        data: {
            type: "TASK",
            task,
        },
    })

    // dnd-kit style
    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    }

    if (isDragging) {
        return (
            <div
                ref={setNodeRef}
                style={style}
                className="opacity-50 h-[100px] min-h-[100px] items-center flex text-left rounded-xl border-2 border-primary/20 cursor-grab relative"
            />
        )
    }

    const priorityColor: Record<string, string> = {
        HIGH: "bg-red-500",
        MEDIUM: "bg-yellow-500",
        LOW: "bg-blue-500"
    }

    const color = priorityColor[task.priority] || "bg-gray-500"

    return (
        <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
            <Card className="hover:ring-2 hover:ring-primary/20 transition-all cursor-grab relative group">
                <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between space-y-0">
                    <span className={`w-2 h-2 rounded-full ${color}`} />
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onEdit(task)}>
                            <Pencil className="w-3 h-3 text-muted-foreground" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onDelete(task.id)}>
                            <Trash className="w-3 h-3 text-destructive" />
                        </Button>
                    </div>
                </CardHeader>
                <CardContent className="p-4 pt-0 text-left">
                    <p className="font-semibold line-clamp-1">{task.title}</p>
                    {task.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{task.description}</p>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
