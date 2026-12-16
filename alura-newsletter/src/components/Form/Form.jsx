import { useState } from "react"

export const Form = ({ onSubmit }) => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')

    const handleSubmit = event => {
        event.preventDefault()

        setName('')
        setEmail('')

        onSubmit({ name: name, email: email })
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-gray-200 dark:bg-dark-200 grid p-10 rounded-2xl min-h-96 min-w-150 shadow-lg"
        >
            <div className="flex flex-col gap-3">
                <label className="font-semibold dark:text-gray-100">Nome: </label>
                <input
                    className="bg-white dark:bg-dark-100 p-2 outline-none rounded-lg dark:text-gray-100 border border-gray-400"
                    type="text"
                    placeholder="Insira seu nome..."
                    valor={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>

            <div className="flex flex-col gap-3">
                <label className="font-semibold dark:text-gray-100">Email:</label>
                <input
                    className="bg-white dark:bg-dark-100 p-2 outline-none rounded-lg dark:text-gray-100 border border-gray-400"
                    type="email"
                    placeholder="Insira seu email..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>


            <button
                type="submit"
                className="bg-alura-100 dark:bg-dark-100 rounded-xl 
                max-w-1/3 max-h-12 cursor-pointer text-gray-100 font-bold
                active:scale-95 shadow-sm hover:bg-alura-200"
            >Seguir</button>
        </form>
    )
}
