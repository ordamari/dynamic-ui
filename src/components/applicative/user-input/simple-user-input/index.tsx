import { Send } from "lucide-react"
import { Controller } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"
import { useSimpleUserInput } from "@/hooks/useSimpleUserInput"
import InputError from "../input-error"

const SimpleUserInput = () => {
    const { form, onSubmit, isLoading, error } = useSimpleUserInput()

    return (
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="flex items-end gap-2 rounded-2xl border bg-background p-2 shadow-sm">
                <Controller
                    name="message"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <div className="min-w-0 flex-1">
                            <Textarea
                                {...field}
                                aria-invalid={fieldState.invalid}
                                placeholder="Type a message…"
                                autoComplete="off"
                                disabled={isLoading}
                                rows={1}
                                className="max-h-32 min-h-10 resize-none border-0 bg-transparent shadow-none focus-visible:ring-0 dark:bg-transparent"
                                onKeyDown={(event) => {
                                    if (
                                        event.key === "Enter" &&
                                        !event.shiftKey
                                    ) {
                                        event.preventDefault()
                                        void form.handleSubmit(onSubmit)()
                                    }
                                }}
                            />
                            {fieldState.invalid && (
                                <FieldError
                                    className="px-1"
                                    errors={[fieldState.error]}
                                />
                            )}
                        </div>
                    )}
                />
                <Button
                    type="submit"
                    size="icon"
                    className="shrink-0 rounded-xl"
                    disabled={isLoading}
                    aria-label="Send message"
                >
                    <Send />
                </Button>
            </div>
            {error && <InputError message={error} />}
        </form>
    )
}

export default SimpleUserInput
