export const InputForm = ({
    label, 
    type = 'text', 
    placeholder = 'Insira o dado...', 
    value, 
    aoAlternado,
    required = false
}) => {
    return (
        <div className="flex flex-col gap-3">
            <label className="font-semibold dark:text-gray-100">{label}</label>
            <input
                className="pl-4 bg-white dark:bg-dark-100 p-2 outline-none rounded-lg dark:text-gray-100 focus:border-2 
                focus:border-dark-200 dark:focus:border-alura-100 focus:invalid:border-2 focus:invalid:border-red-400"
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={aoAlternado}
                required={required}
            />
        </div>
    )
}
