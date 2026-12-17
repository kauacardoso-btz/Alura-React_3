import { useId } from "react"

export const InputForm = ({ label, aoAlternado, className = "", ...props }) => {
    const inputId = useId()

    return (
        <div className="flex flex-col gap-2">
            <label htmlFor={inputId} className="font-semibold dark:text-gray-100">
                {label}
            </label>
            <input
                id={inputId}
                onChange={aoAlternado}
                className={`rounded-lg border-2 border-transparent bg-white py-2 pr-2 pl-4 outline-none transition-colors focus:border-dark-200 focus:invalid:border-red-400 dark:bg-dark-100 dark:text-gray-100 dark:focus:border-alura-100 ${className}`}
                {...props}
            />
        </div>
    )
}
