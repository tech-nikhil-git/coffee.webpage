const Top = () =>{

    return (
        <div className="flex flex-row justify-between p-5">
            <div>
               <div>
                 <h1 className="text-2xl font-extralight">TRENDY COLLECTION</h1>
                 <h6 className="text-7xl font-semibold">Make your <span className="text-amber-300">Interior</span></h6>
                 <h6 className="text-6xl font-semibold">Unique & Modern <span className="text-amber-300">.</span></h6>
               </div>
                <div className="mt-7 border-l-2 pl-2 border-gray-400">
                    <h1 className="text-gray-400 font-extralight">Turn your room with panto into a lot more</h1>
                    <h1 className="text-gray-400 font-extralight" > minimalist and modern.</h1>
                </div>
                <div className="flex flex-row gap-10 pt-10">
                    <button className="bg-orange-400 px-5 py-2 rounded-2xl text-white text-xs">Discover Now</button>
                    <h2>Watch video</h2>
                </div>
                <div className="flex flex-row pt-10 ">
                    <div className="flex flex-row overflow-auto ">
                        <img className="rounded-full size-10" src="https://i.pinimg.com/736x/bb/69/3a/bb693a142c4b7e15e949b94c2ffc4ed2.jpg"></img>
                        <img className="rounded-full size-10"  src="https://i.pinimg.com/736x/bb/69/3a/bb693a142c4b7e15e949b94c2ffc4ed2.jpg"></img>
                        <img className="rounded-full size-10"  src="https://i.pinimg.com/736x/d7/d6/a9/d7d6a9db7cb4088a3158e3216c30213a.jpg"></img>
                        <img className="rounded-full size-10"  src="https://i.pinimg.com/736x/9a/93/c6/9a93c667bab9bd48cfd54a1d45d43ca2.jpg"></img>
                        
                    </div>
                    <h1 className="pt-2 pl-5">Used by 30k+ people globally</h1>
                </div>
            </div>
            <div className="flex  bg-[url(https://i.pinimg.com/1200x/aa/49/fd/aa49fd8063a7815b7e43b8b5202d8329.jpg)] bg-cover size-110 mr-30">
            <div className="ml-80 mt-80 bg-white p-3 rounded-md">
                <div className="size-40 flex flex-col overflow-hidden relative">
                    <div className="flex flex-row justify-between border-b-2 pb-5">
                        <div>
                            <h2>Sofa</h2>
                            <h1>Roly style</h1>
                        </div>
                        <div>
                            <h2>$98.59</h2>
                        </div>
                    </div>
                    <h1>Color</h1>
                </div>
            </div>
            </div>
        </div>
    )
}

export default Top