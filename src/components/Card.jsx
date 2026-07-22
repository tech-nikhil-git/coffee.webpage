const Card = ()=>{

    return (
        <div className="flex flex-row p-5 mt-10 gap-3">
            <div className="flex flex-row justify-evenly bg-orange-100 gap-10 w-1/2 rounded-md">
                
                <div className="pt-20">
                    <h2 className="font-semibold">Long Sofa</h2>
                    <h1 className="font-extralight pt-2">Structure almost highlights</h1>
                    <button className="text-amber-500 pt-20 ">SHOP NOW</button>
                </div>
                <div>
                  <img className="mix-blend-multiply size-70 pt-10" src="https://i.pinimg.com/1200x/d6/08/bc/d608bcbf48e9bc9eadb5bf82f89200a2.jpg"/>
                </div>
            </div>
            <div className="flex flex-row justify-evenly  bg-blue-200 gap-10 w-1/2 rounded-md">
    
                <div className="pt-20">
                    <h2 className="font-semibold">Dining Chair</h2>
                    <h1 className="font-extralight pt-2">Structure almost highlights</h1>
                    <button className="text-amber-500 mt-20 ">SHOP NOW</button>
                </div>
                <div>
                  <img className="mix-blend-multiply size-80" src="https://i.pinimg.com/1200x/e0/c4/fa/e0c4fafbedb2607a8eddb8db74ddef86.jpg"/>
                </div>
            </div>
           
        </div>
    )
}

export default Card