import { MoonIcon, SunIcon } from '@heroicons/react/24/solid'

export const ToggleTheme = ({modo, onAlternarModo}) => {
  return (
    <button
        type='button'
        onClick={() => onAlternarModo()}
      >
        {modo
          ? <SunIcon className='h-8 text-gray-100 hidden sm:block cursor-pointer'/>
          : <MoonIcon className='h-8 text-gray-100 hidden sm:block cursor-pointer'/>}
      </button>
  )
}
