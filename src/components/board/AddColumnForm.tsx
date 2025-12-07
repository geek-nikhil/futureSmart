import { useState, useEffect } from "react"
import { Dialog, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface AddColumnFormProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    onSubmit: (title: string) => Promise<void>
    initialTitle?: string
}

export function AddColumnForm({ open, onOpenChange, onSubmit, initialTitle }: AddColumnFormProps) {
    const [title, setTitle] = useState("")
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (open) setTitle(initialTitle || "")
    }, [open, initialTitle])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!title.trim()) return

        setLoading(true)
        try {
            await onSubmit(title)
            onOpenChange(false)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogHeader>
                <DialogTitle>{initialTitle ? "Rename Column" : "Add New Column"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <Input
                        placeholder="Column title..."
                        value={title}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
                        autoFocus
                    />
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
