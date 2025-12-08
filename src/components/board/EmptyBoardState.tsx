import { Button } from "@/components/ui/button"
import { Kanban, Plus } from "lucide-react"

interface EmptyBoardStateProps {
    onAddColumn: () => void
}

export function EmptyBoardState({ onAddColumn }: EmptyBoardStateProps) {
    return (
        <div className="flex h-[80vh] w-full flex-col items-center justify-center space-y-6 text-center animate-in fade-in zoom-in duration-500">
            <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-blue-100 dark:bg-slate-800 shadow-lg ring-8 ring-blue-50 dark:ring-slate-900/50">
                <Kanban className="h-20 w-20 text-blue-600 dark:text-blue-400" />
                <div className="absolute -bottom-2 -right-2 rounded-full bg-white p-2 shadow-md dark:bg-slate-700">
                    <Plus className="h-6 w-6 text-green-500" />
                </div>
            </div>

            <div className="space-y-2 max-w-md mx-auto px-4">
                <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    No Columns Yet
                </h3>
                <p className="text-muted-foreground text-slate-600 dark:text-slate-400">
                    Your board is looking a bit empty! Create your first column to start organizing tasks and boosting productivity.
                </p>
            </div>

            <Button
                size="lg"
                onClick={onAddColumn}
                className="mt-4 gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
                <Plus className="h-5 w-5" />
                Create First Column
            </Button>
        </div>
    )
}
