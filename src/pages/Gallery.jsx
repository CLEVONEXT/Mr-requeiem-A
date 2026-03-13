import { useState } from "react";
import Card from "../components/Card";

const images = [
  { id:1,title:"Project 1",image:"https://picsum.photos/600/800?random=1"},
  { id:2,title:"Project 2",image:"https://picsum.photos/600/800?random=2"},
  { id:3,title:"Project 3",image:"https://picsum.photos/600/800?random=3"},
  { id:4,title:"Project 4",image:"https://picsum.photos/600/800?random=4"},
  { id:5,title:"Project 5",image:"https://picsum.photos/600/800?random=5"},
  { id:6,title:"Project 6",image:"https://picsum.photos/600/800?random=6"},
  { id:7,title:"Project 7",image:"https://picsum.photos/600/800?random=7"},
  { id:8,title:"Project 8",image:"https://picsum.photos/600/800?random=8"},
  { id:9,title:"Project 9",image:"https://picsum.photos/600/800?random=9"},
];

export default function Gallery(){

const [selected,setSelected] = useState(null);

return(

<div className="gallery-grid">

{images.map((item)=>(
<Card
key={item.id}
image={item.image}
title={item.title}
badge="Preview"
onClick={()=>setSelected(item.image)}
/>
))}

{selected && (

<div className="lightbox" onClick={()=>setSelected(null)}>

<img src={selected} alt="preview"/>

</div>

)}

</div>

)

}