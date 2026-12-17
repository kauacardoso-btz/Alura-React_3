export const Button = ({
    type = 'button',
    aoClicar,
    content = 'Clique aqui',
    style = `bg-alura-100 dark:bg-dark-100 rounded-xl max-w-1/3 max-h-12 
    cursor:pointer text-gray-100 font-bold active:scale-95 shadow-sm hover:bg-alura-200 
    hover:animate-pulse focus:dark:border-alura-100`
}) => {
    return (
        <button
            className={style}
            onClick={aoClicar}
            type={type}
        >
            {content}
        </button>
    )
}
