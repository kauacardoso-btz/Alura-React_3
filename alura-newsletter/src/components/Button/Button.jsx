const baseStyles =
  "inline-flex cursor-pointer items-center justify-center rounded-xl font-bold text-gray-100 transition-all outline-none focus-visible:ring-2 focus-visible:ring-alura-100 active:scale-95"

const variants = {
  primary:
    "bg-alura-100 px-6 shadow-sm hover:animate-pulse hover:bg-alura-200 dark:bg-dark-100",
  icon:
    "bg-transparent p-2 hover:text-gray-400",
}

export const Button = ({
  type = "button",
  variant = "primary",
  aoClicar,
  children = "Clique aqui!",
  className = "",
  ...props
}) => {
  return (
    <button
      type={type}
      onClick={aoClicar}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
