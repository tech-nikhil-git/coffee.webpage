import { PersonStanding, CalendarDays } from 'lucide-react';
const End = (props) =>{
    return (
        
            <div className="size-70 mt-10">
               <img src={props.img} />
               <div className="flex flex-row mt-3 gap-7">
                <div className='flex flex-row'>
                    <h1 className='text-gray-500 font-extralight'><PersonStanding /></h1>
                    <h1 className='text-gray-500 font-extralight'>Admin</h1>
                </div>
                <div className='flex flex-row gap-2'>
                    <h1 className='text-gray-500 font-extralight'><CalendarDays /></h1>
                    <h1 className='text-gray-500 font-extralight'>{props.date}</h1>
                </div>
               </div>
               <h3 className="mt-3 font-extralight">{props.tag}</h3>
            </div>
      
    )
}

export default End