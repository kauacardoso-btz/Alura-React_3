import { useState } from "react"
import { InputForm } from "./InputForm"
import { ButtonForm } from "./ButtonForm"
import { Button } from "../Button/Button"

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
            <InputForm
                label='Nome:'
                placeholder="Informe seu nome..."
                value={name}
                aoAlternado={(e) => setName(e.target.value)}
                required={true}
            />

            <InputForm
                label='Email:'
                type='email'
                placeholder="Informe seu email..."
                value={email}
                aoAlternado={(e) => setEmail(e.target.value)}
            />

            <Button
                style="bg-alura-100 dark:bg-dark-100 rounded-xl 
                max-w-1/3 max-h-12 cursor-pointer text-gray-100 font-bold
                active:scale-95 shadow-sm hover:bg-alura-200"
                type="submit"
                content="Seguir"
            />
        </form>
    )
}
