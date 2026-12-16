import { BookmarkIcon } from '@heroicons/react/24/solid'

export const Tag = ({ text }) => {
  return (
    <div className="rounded-xl bg-alura-100 dark:bg-dark-100 mx-2 pe-10 ps-3 py-1 flex">
      <BookmarkIcon className='h-6 text-amber-50 me-2'/> 
      <a className='text-amber-50 uppercase font-bold'>{text}</a>
    </div>
  )
  
}
