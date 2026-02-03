
import Rightcard from './rightcard'

const Rightcontent = (props) => {
  console.log(props.users)
  return (
    <div id='right' className='h-full w-2/3 p-6 flex flex-nowrap gap-10'>
     {props.users.map(function(elem,idx){
      return <Rightcard key={idx} color={elem.color} id={idx} img={elem.img} tag={elem.tag} />
     })}
    </div>
  )
}

export default Rightcontent
