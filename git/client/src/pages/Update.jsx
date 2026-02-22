import { useEffect, useState } from "react"
import axios from "axios"

const Update = () => {
    const [data, setData] = useState([])

    async function getData() {
        const res = await axios.get('http://localhost:4000/api/v2/')
        setData(res.data)
    }

    async function deleted(id){
      await axios.delete(`http://localhost:4000/api/v2/del/${id}`)
      alert("Expense deleted successfully")
      getData()
    }

    useEffect(() => {
        getData()
    }, [])

   return (
  <div className="expense-container">
    <h2 style={{textAlign:'center'}}>Expense Management</h2>
    {data.map((item) => (
      <div className="info" key={item._id}>
       
        <h4>{item.date ? item.date.slice(0, 10) : "No Date"}</h4>
        
        <h4>{item.name}</h4>
        <h4 className="amount-tag">₹{item.amount}</h4>
        <h4 className="category-badge">{item.category}</h4>
      
        <div className="btn-group">
         
          <button className="btn-delete" onClick={()=>{deleted(item._id)}}>🗑️Delete</button>
        </div>
      </div>
    ))}
  </div>
);
}

export default Update