import { Button } from "../Button/Button"
import { ToggleTheme } from "../ToggleTheme/ToggleTheme"
import { ArrowRightStartOnRectangleIcon } from "@heroicons/react/24/solid"

export const Header = ({ user, modoEscuro, onAlternarModo, logoutUser }) => {
  return (
    <header className="flex h-20 items-center justify-between bg-alura-200 px-5 text-gray-100 sm:m-5 sm:rounded-xl dark:bg-dark-200">
      <span>Olá, {user?.name || 'Usuário'}!</span>
      <h1 className="text-xl">Alura Newsletter</h1>
      <article className="flex gap-3">
        <ToggleTheme modo={modoEscuro} onAlternarModo={onAlternarModo} />
        <Button variant="icon" aoClicar={logoutUser} aria-label="Sair">
          <ArrowRightStartOnRectangleIcon className="hidden h-8 sm:block" />
        </Button>
      </article>
    </header>
  )
}
