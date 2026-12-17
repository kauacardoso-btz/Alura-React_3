export const Tag = ({ text, className = '' }) => {
  return (
    <span className={
      `flex min-w-0 cursor-default items-center justify-center rounded-lg bg-alura-100 px-2 py-1.5
      text-center text-xs leading-snug font-bold text-amber-50 uppercase wrap-anywhere
      hover:scale-110 hover:bg-alura-200 sm:text-sm dark:bg-dark-100 ${className}`}>
      {text}
    </span>
  )
  
}
