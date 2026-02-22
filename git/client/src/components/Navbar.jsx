import { Link } from "react-router-dom"
import './Navbar.css'

const Navbar= () =>{
    return(
<div className="box">
    <ul >
        <img style={{height:'40px'}} src="25473.png" alt="" />
      <Link style={{textDecoration:'none'}} to={'/'}> <li style={{listStyle:'none'}}>Home</li></Link> 
       <Link style={{textDecoration:'none'}} to={'/add'}> <li>Add</li></Link> 
        <Link style={{textDecoration:'none'}} to={'/edit'}><li>Details</li></Link> 
    </ul>

</div>
    )
}

export default Navbar

