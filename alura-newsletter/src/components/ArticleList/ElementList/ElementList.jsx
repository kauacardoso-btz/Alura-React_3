import { TagList } from "./TagList"

export const ElementList = ({ props }) => {
    return (
        <article className="dark:bg-dark-200 bg-gray-200 min-w-0 p-4 sm:p-5 rounded-2xl shadow-sm flex flex-col gap-5">
            <h1 className="text-start font-bold dark:text-gray-100 text-xl mt-2 mx-1 sm:mx-2">{props.title}</h1>
            <TagList tags={props.tags} />

            <hr className="mx-3 dark:text-gray-500" />
            {props.text.map((text) => <p key={text} className="dark:text-gray-300 mx-1 leading-relaxed wrap-anywhere sm:mx-2">{text}</p>)}
        </article>
    )
}
