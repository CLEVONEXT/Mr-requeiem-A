import { useState } from "react"
import "./CardNav.css"

const CardNav = ({ items = [] }) => {

const [open,setOpen] = useState(false)

return (

<div className="card-nav-container">

<div className="menu-btn" onClick={()=>setOpen(!open)}>
☰
</div>

{open && (

<div className="card-menu">

{items.map((item,i)=>(

<div
key={i}
className="card-item"
style={{background:item.bgColor,color:item.textColor}}
>

<h3>{item.label}</h3>

<div className="links">
{item.links.map((link,index)=>(
<a key={index} href={link.href}>
{link.label}
</a>
))}
</div>

</div>

))}

</div>

)}

</div>

)

}

export default CardNav