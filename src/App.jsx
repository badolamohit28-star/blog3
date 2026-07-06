import { images, products } from "../public/assets";
import Card from "./components/Card";

export default function App() {
  return (
    <div className="">
      <img className="h-[100vh] w-full object-cover" src={images.img2} alt="" />
     <div className="flex flex-wrap justify-center items-center gap-4 mt-10">
      <Card name ={products[0].title}  img ={products[0].img}  desc ={products[0].desc}  />
      <Card name ={products[1].title}  img ={products[1].img}  desc ={products[1].desc}  />
      <Card name ={products[2].title}  img ={products[2].img}  desc ={products[2].desc}  />
      <Card name ={products[3].title}  img ={products[3].img}  desc ={products[3].desc}  />
     
     </div>
    </div>
  );
}
