import { products } from "../../public/assets";

export default function Card(props){
    console.log(props)
    return (
       <>
        <div className="w-[250px] h-[300px]">
        <img className="w-full h-[70%]" src={props.img} alt="" />
        <p>{props.name}</p>
      </div>
     
       </>
              
    )
}