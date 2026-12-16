import data from '../../../data/articles.json'
import { ElementList } from './ElementList/ElementList'

export const ArticleList = () => {
  return (
    <div className='grid xl:grid-cols-2 gap-5 xl:mx-60 sm:mx-20 mx-5 mt-5'>
        {data.map(props =>  <ElementList props={props} key={props.title}/>)}
    </div>
  )
}
