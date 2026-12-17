export const Button = ({
    type = 'button', 
    aoClicar, 
    content = 'Clique aqui', 
    style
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
