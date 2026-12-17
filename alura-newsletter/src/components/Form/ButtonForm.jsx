export const ButtonForm = ({ type, text }) => {
    return (
        <button
            type={type}
            className="bg-alura-100 dark:bg-dark-100 rounded-xl 
                max-w-1/3 max-h-12 cursor-pointer text-gray-100 font-bold
                active:scale-95 shadow-sm hover:bg-alura-200"
        >{text}
        </button>
    )
}
