import Bottom from "./components/Bottom"
import Card from "./components/Card"
import Center from "./components/Center"
import End from "./components/End"
import Last from "./components/Last"
import Last2 from "./components/Last2"
import Mid from "./components/Mid"
import Navbar from "./components/Navbar"
import Navbar2 from "./components/Navbar2"
import Left from "./components/page2/Left"
import Top from "./components/Top"

const App = ()=>{

  const arr = [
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
      img: "https://i.pinimg.com/1200x/4d/b3/2e/4db32e50ee80d20d5f012c4f99082453.jpg",
      price: "$258",
      tag: "Reading chair"
    },
    {
      img: "https://i.pinimg.com/736x/e7/dd/23/e7dd23abdf7d9fa27eab7beeb21a3ec2.jpg",
      price: "$261",
      tag: "Circular coffee chair"
    }
  ]

  const arr2 =[
    {
      date: "August,3,201",
      img: "https://i.pinimg.com/736x/31/9d/2a/319d2a21d8e943404c06932dc6d6867d.jpg",
      tag: "Going all-in with millennial design"
    },
     {
      date: "August,5,2021",
      img: "https://i.pinimg.com/736x/da/cd/86/dacd86d2f86f95b605a7b08c61856b30.jpg",
      tag: "Exploring new way of decorating"
    },
     {
      date: "August,9,2021",
      img: "https://i.pinimg.com/736x/83/4c/97/834c97d5c5a9e219e915400b2d1752f6.jpg",
      tag: "Handmade pieces that took time to made"
    }
  ]
 
  return (
    <div> 
      <Navbar/>
      <Top/>
      <Card/>
      <Mid/>
      <div className="flex flex-row p-5 gap-5 mt-10">
        {
          arr.map(function(elem){
            return (
              <Center img={elem.img} price={elem.price} tag={elem.tag}/>
            )
          })
          
        }
      </div>
      <Navbar2/>
      <Left />
      <Last/>
      <Last2/>
      <div className="flex flex-row gap-5 justify-center">
        {
          arr2.map(function(elem){
            return (
              <End tag={elem.tag} img={elem.img} date={elem.date} />
            )
          })
        }
      </div>
      <Bottom/>
      

    </div>
  )
}

export default App