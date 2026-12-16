import data from '../../../data/articles.json'
import { ElementList } from './ElementList/ElementList'

export const ArticleList = () => {
  return (
    <div className='mx-auto my-5 grid w-full max-w-6xl grid-cols-1 gap-5 px-4 sm:px-6 lg:grid-cols-2 lg:px-8'>
        {data.map(props =>  <ElementList props={props} key={props.title}/>)}
    </div>
  )
}
