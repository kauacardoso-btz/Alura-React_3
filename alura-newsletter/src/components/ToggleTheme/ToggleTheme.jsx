import { MoonIcon, SunIcon } from '@heroicons/react/24/solid'
import { Button } from '../Button/Button'

const iconStyle = 'hidden h-8 sm:block'

export const ToggleTheme = ({ modo, onAlternarModo }) => {
  return (
    <Button
      variant="icon"
      aoClicar={onAlternarModo}
      aria-label={modo ? 'Ativar tema claro' : 'Ativar tema escuro'}
    >
      {
        modo
          ? <SunIcon className={iconStyle} />
          : <MoonIcon className={iconStyle} />
      }
    </Button>
  )
}
