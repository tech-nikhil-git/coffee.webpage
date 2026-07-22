import { Search , Handbag }  from 'lucide-react';
const Navbar = ()=>{

    return (

        <div className='flex flex-row justify-between p-5'>
            <div><h2 className='font-bold'>S<span className='text-amber-300'>tudio</span></h2></div>
            <div className='flex flex-row gap-10'>
                <h1>Home</h1>
                <h1>Product</h1>
                <h1>Sales</h1>
                <h1>Contact</h1>
            </div>
            <div className='flex flex-row gap-5'>
                <button><Search /></button>
                <button><Handbag /></button>
                <button className='bg-amber-500 px-2 rounded-md text-white'>Sign in</button>
            </div>
        </div>
    )
}

export default Navbar