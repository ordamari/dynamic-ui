type InputErrorProps = {
    message: string
}

const InputError = ({ message }: InputErrorProps) => {
    return (
        <p role="alert" className="mt-2 text-sm text-destructive">
            {message}
        </p>
    )
}

export default InputError
