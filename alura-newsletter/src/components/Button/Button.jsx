export const Button = ({type, aoClicar, content, style}) => {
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
