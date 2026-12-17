import { Button } from "../Button/Button"
import { ToggleTheme } from "../ToggleTheme/ToggleTheme"
import { ArrowRightStartOnRectangleIcon } from "@heroicons/react/24/solid"

export const Header = ({ user, modoEscuro, onAlternarModo, logoutUser }) => {
  return (
    <div className="flex h-20 bg-alura-200 dark:bg-dark-200 justify-between items-center px-5 sm:rounded-xl sm:m-5">
      <span className="text-gray-100">Olá, {user?.name || 'Usuário'}!</span>
      <h1 className="text-gray-100 text-xl">Alura Newsletter</h1>
      <article className="flex gap-3">
        <ToggleTheme modo={modoEscuro} onAlternarModo={onAlternarModo} />
        <Button
          style=""
          aoClicar={logoutUser}
          content={
            <ArrowRightStartOnRectangleIcon
              className='h-8 text-gray-100 hidden sm:block cursor-pointer hover:text-gray-400'
            />
          }
        />
      </article>
    </div>
  )
}
