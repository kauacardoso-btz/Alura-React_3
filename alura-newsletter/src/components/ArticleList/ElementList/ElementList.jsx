import { Tag } from "./Tag"

export const ElementList = ({ props }) => {
    return (
        <main className="dark:bg-dark-200 bg-gray-200 p-5 rounded-2xl shadow-xl/30 flex flex-col gap-5">
            <h1 className="text-start font-bold dark:text-gray-100 text-xl mt-2 mx-2">{props.title}</h1>
            <div className="flex">
                {props.tags.map((text) => <Tag key={text} text={text} />)}
            </div>

            <hr className="mx-3 dark:text-gray-500"/>
            <p className="dark:text-gray-300 mx-5">{props.text}</p>            
        </main>
    )
}
