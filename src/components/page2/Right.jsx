import { Plus } from 'lucide-react';
const Right = (props) =>{

    return (
        <div className='size-50'>
            <div className='bg-gray-100 rounded-md'>
                    <img className='mix-blend-multiply' src={props.img}></img>
            </div>
             <div>
                    <h1 className='mt-3 pl-2 font-extralight'>{props.tag}</h1>
                    <div className='pl-2 pr-5 mt-3 flex flex-row justify-between'>
                        <h2>{props.price}</h2>
                        <button className='bg-orange-400 rounded-full text-white'><Plus /></button>
                    </div>
            </div>
        </div>
    )
}
export default Right