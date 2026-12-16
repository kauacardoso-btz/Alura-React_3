import { Tag } from "./Tag"

export const ElementList = ({ props }) => {
    return (
        <main className="bg-dark-200 dark:bg-alura-200 p-5 rounded-2xl shadow-xl/30 flex flex-col gap-5">
            <h1 className="text-center font-bold text-gray-100 text-xl mt-2">{props.title}</h1>
            <hr className="mx-3 text-gray-100"/>
            <p className="text-gray-100 mx-5">{props.text}</p>

            <hr className="mt-auto mx-3 text-gray-100"/>
            <div className="flex">
                {props.tags.map((text) => <Tag key={text} text={text} />)}
            </div>
        </main>
    )
}
