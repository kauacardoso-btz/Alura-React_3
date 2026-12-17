import { useState } from "react"
import { InputForm } from "./InputForm"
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
            className="grid min-h-96 min-w-150 rounded-2xl bg-gray-200 p-10 shadow-lg dark:bg-dark-200"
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
                required={true}
            />

            <Button
                type="submit"
                className="w-full sm:w-1/3"
            >
                Seguir
            </Button>
        </form>
    )
}
