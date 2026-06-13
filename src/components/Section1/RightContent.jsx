import RightCard from "./RightCard"

const RightContent = (props) => {
  return (
    <div className="flex rounded-4xl shrink-0 gap-10 flex-nowrap  h-full p-6 w-2/3 ">
     
      {props.users.map(function(e, idx){
       return <RightCard key={idx} color={e.color} id={idx} img={e.img} tag={e.tag}/>
      })}
      
    </div>
  )
}

export default RightContent
