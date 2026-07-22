import Right from "./Right"

const Left = (props) =>{
     const arr2 = [
    {
      img: "https://i.pinimg.com/736x/bd/6d/5e/bd6d5e2a06176520e010496501ffc7c7.jpg",
      price: "$299",
      tag: "Clean cut dining chair"
    },
    {
      img: "https://i.pinimg.com/1200x/1a/19/c1/1a19c137d0d482b9ca3631f7f7eb8264.jpg",
      price: "$270",
      tag: "Afternoon coat hanger"
    },
    {
      img: "https://i.pinimg.com/1200x/1f/3e/dc/1f3edcbd323f65735de4a0f55b824e9c.jpg",
      price: "$258",
      tag: "Reading chair"
    },
    {
      img: "https://i.pinimg.com/736x/e7/dd/23/e7dd23abdf7d9fa27eab7beeb21a3ec2.jpg",
      price: "$261",
      tag: "Circular coffee chair"
    },
    {
      img: "https://i.pinimg.com/736x/8b/86/84/8b86842d41c0d14bc712406958c1add3.jpg",
      price: "$345",
      tag: "Mordern chair",
    },
    {
      img: "https://i.pinimg.com/1200x/54/14/8a/54148a06aafa9000493939a3f1e31929.jpg",
      price: "$278",
      tag: "Arm chair",
    },
    {
        img: "https://i.pinimg.com/1200x/82/6c/c9/826cc9a941e0d017b3d6ed5aff39f913.jpg",
        price: "$157",
        tag: "Primium chair",
    },
    {
        img: "https://i.pinimg.com/736x/b6/3c/df/b63cdf3d64515f51c4ece3fc1165da96.jpg",
        price: "$201",
        tag: "Table chair",
    }
  ]

    return(
        <div className="flex flex-row justify-between p-5 gap-3">
            <div className="w-1/4 bg-[url(https://images.squarespace-cdn.com/content/v1/540567f8e4b0f4290346d1bd/1652794465629-OE5SJWJ8AOCXMF8IJHNZ/Corner+Big_Grey_3.jpg?format=2500w)] bg-cover rounded-l-md">
            </div>
                
            
            
            <div className="flex flex-row flex-wrap w-3/4 h-150 gap-5">
                {
                   arr2.map(function(elem){
                      return(
                         <Right img={elem.img} price={elem.price} tag={elem.tag} />
                     )
                  })
                }
            </div>
            
        </div>
    )
}

export default Left