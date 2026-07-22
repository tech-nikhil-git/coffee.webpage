const Bottom = ()=>{

    return (
        <div className="flex flex-row justify-center gap-70 pt-10 pb-10 m-5 bg-green-800 mt-50 rounded-b-4xl">
            <div className="w-1/3 pl-10">
                <div>
                    <h3 className="font-bold text-xl text-white">S<span className="text-amber-300">tudio</span></h3>
                    <h1 className="font-extralight mt-5 text-white">There are many variation of passward of lorem ispum available, but the majority have sutterd atteraction in same injected</h1>
                </div>
                <div className="flex flex-row mt-5 gap-3">
                    <a><img className="size-10 rounded-full mix-blend-multiply border-2" src="https://i.pinimg.com/1200x/a1/18/02/a118020e2562f99179c6e2e25ca96ec0.jpg"/></a>
                    <a><img className="size-10 rounded-full mix-blend-multiply border-2" src="https://i.pinimg.com/736x/05/f6/23/05f623c1a04116fe7f220eebbace969f.jpg" /></a>
                    <a><img className="size-10 rounded-full mix-blend-multiply border-2" src="https://i.pinimg.com/1200x/08/17/15/0817158f3a05c0d62de647c28f4cde54.jpg"/></a>
                    <a><img className="size-10 rounded-full mix-blend-multiply border-2" src="https://i.pinimg.com/1200x/5d/13/c6/5d13c671ac7f8a812ba5fef221230e9b.jpg"/></a>
                </div>
            </div>
            <div className="flex flex-row w-2/3 gap-35">
                <div>
                    <h3 className="font-bold text-white">Fiture</h3>
                    <ul className="text-white  font-extralight">
                        <li>About</li>
                        <li>Product</li>
                        <li>Discover</li>
                        <li>Contact</li>
                    </ul>
                </div>
            
                <div>
                    <h3 className="font-bold text-white">Support</h3>
                    <ul className="text-white  font-extralight">
                       <li>Cart</li>
                       <li>Login</li>
                       <li>Conection</li>
                       <li>Privacy</li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold text-white">Categories</h3>
                    <ul className="text-white  font-extralight">
                       <li>All furniture</li>
                       <li>Furniture</li>
                       <li>wallpaper</li>
                       <li>Addtional</li>
                    </ul>
                </div>
            </div>
  
        </div>
    )
}

export default Bottom