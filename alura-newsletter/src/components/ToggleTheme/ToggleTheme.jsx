import { MoonIcon, SunIcon } from '@heroicons/react/24/solid'
import { Button } from '../Button/Button'

export const ToggleTheme = ({ modo, onAlternarModo }) => {
  return (
    <Button
      style=''
      aoClicar={() => onAlternarModo()}
      content={modo
        ? <SunIcon className='h-8 text-gray-100 hidden sm:block cursor-pointer hover:text-gray-400' />
        : <MoonIcon className='h-8 text-gray-100 hidden sm:block cursor-pointer hover:text-gray-400' />}
    />
  )
}
