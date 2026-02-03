
const Rightcardcontent = (props) => {
    console.log(props.color);
    
  return (
    <div>
      <div className="absolute top-0 left-0 h-full w-full  p-10 flex flex-col justify-between">
        <h2 className=" font-semibold text-xl bg-white rounded-full h-12 w-12 flex justify-center items-center  ">{props.id+1}</h2>
        <div>
          <p className="text-lg leading-normal text-white mb-14 font-medium">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptatum odit perferendis nemo explicabo, dicta consequatur molestias! Laudantium perferendis saepe magnam.</p>
          <div className="flex justify-between ">
            <button style={{backgroundColor:props.color}} className="rounded-full px-8 py-3  
            text-white font-medium ">{props.tag}</button>
            <button style={{backgroundColor:props.color}}  className="rounded-full px-4 py-3  text-white font-medium "><i className="ri-arrow-right-line"></i> </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Rightcardcontent
