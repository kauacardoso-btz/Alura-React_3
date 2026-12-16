import { MoonIcon, SunIcon } from '@heroicons/react/24/solid'

export const Header = ({ modoEscuro, setModoEscuro }) => {
  return (
    <div className="flex h-20 bg-gray-500 justify-between items-center px-5 sm:rounded-xl sm:m-5">
      <span className="text-gray-100">Olá, usuário!</span>
      <h1 className="text-gray-100 text-xl">Alura Newsletter</h1>
      {/* <input className="hidden sm:block" type="checkbox" /> */}

      <button
        type='button'
        onClick={() => setModoEscuro((modo) => !modo)}
      >
        {modoEscuro
          ? <SunIcon className='h-8 text-gray-100 hidden sm:block cursor-pointer'/>
          : <MoonIcon className='h-8 text-gray-100 hidden sm:block cursor-pointer'/>}
      </button>
    </div>
  )
}
