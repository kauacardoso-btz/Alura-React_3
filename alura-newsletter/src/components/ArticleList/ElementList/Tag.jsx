export const Tag = ({ text, className = '' }) => {
  return (
    <span className={
      `flex min-w-0 items-center justify-center rounded-lg bg-alura-100 px-2 py-1.5 
      text-center text-xs leading-snug font-bold text-amber-50 uppercase wrap-anywhere
     dark:bg-dark-100 sm:text-sm hover:bg-alura-200 cursor-default hover:scale-110 ${className}`}>
      {text}
    </span>
  )
  
}
