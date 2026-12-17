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
                required={true}
            />

            <Button
                type="submit"
                content="Seguir"
            />
        </form>
    )
}
