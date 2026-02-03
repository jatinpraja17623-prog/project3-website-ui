import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Page1content = (props) => {
  
  return (
    <div className='py-3 px-16 pt-6 pb-16 flex items-center gap-10 h-[90vh]'>
      <Leftcontent/>
      <Rightcontent users={props.users} />
    </div>
  )
}

export default Page1content
