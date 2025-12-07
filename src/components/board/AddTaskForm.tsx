import { useState, useEffect } from "react"
import { Dialog, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Task, Priority } from "@/lib/types"

interface AddTaskFormProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    onSubmit: (title: string, description: string, priority: Priority) => Promise<void>
    initialData?: Task | null
}

export function AddTaskForm({ open, onOpenChange, onSubmit, initialData }: AddTaskFormProps) {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [priority, setPriority] = useState<Priority>("MEDIUM")
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (open && initialData) {
            setTitle(initialData.title)
            setDescription(initialData.description || "")
            setPriority(initialData.priority)
        } else if (open && !initialData) {
            setTitle("")
            setDescription("")
            setPriority("MEDIUM")
        }
    }, [open, initialData])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!title.trim()) return

        setLoading(true)
        try {
            await onSubmit(title, description, priority)
            onOpenChange(false)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogHeader>
                <DialogTitle>{initialData ? "Edit Task" : "Add New Task"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <Input
                        placeholder="Task title..."
                        value={title}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
                        autoFocus
                    />
                </div>
                <div>
                    <Textarea
                        placeholder="Description (optional)"
                        value={description}
                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    {(['LOW', 'MEDIUM', 'HIGH'] as Priority[]).map((p) => (
                        <Button
                            key={p}
                            type="button"
                            variant={priority === p ? "default" : "outline"}
                            size="sm"
                            onClick={() => setPriority(p)}
                            className="flex-1"
                        >
                            {p}
                        </Button>
                    ))}
                </div>
                <div className="flex justify-end gap-2">
                    <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
                    <Button type="submit" disabled={loading || !title.trim()}>
                        {loading ? "Saving..." : "Save"}
                    </Button>
                </div>
            </form>
        </Dialog>
    )
}
