import { TagList } from "./TagList"

export const ElementList = ({ props }) => {
    return (
        <article className="flex min-w-0 flex-col gap-5 rounded-2xl bg-gray-200 p-4 shadow-sm sm:p-5 dark:bg-dark-200 dark:text-gray-300">
            <h1 className="mx-1 mt-2 text-start text-xl font-bold sm:mx-2 dark:text-gray-100">{props.title}</h1>
            <TagList tags={props.tags} />

            <hr className="mx-3 dark:text-gray-500" />
            {props.text.map((text) => <p key={text} className="mx-1 leading-relaxed wrap-anywhere sm:mx-2">{text}</p>)}
        </article>
    )
}
