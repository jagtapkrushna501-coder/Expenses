import { useState } from "react"
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Create = () => {
  // 1. Your individual states
  const today = new Date().toLocaleDateString('en-CA');
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
 const [date, setDate] = useState(today);
  const navigate = useNavigate()

  // 2. Handle form submission
function sendData(e){

    e.preventDefault()
    axios.post('http://localhost:4000/api/v2/add', {name,amount,category, date})
    alert("Expenses added succesfully")
    navigate('/')

    
    
    // Logic to send to backend goes here
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-sm">
        <h2 className="text-danger mb-4">Add New Expense</h2>

        <form onSubmit={sendData}>
          {/* Name Input */}
          <div className="mb-3">
            <label className="form-label">Expense Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Grocery Shopping"
              value={name}
              onChange={(e) => setName(e.target.value)} // Update 'name'
              required
            />
          </div>

          {/* Amount Input */}
          <div className="mb-3">
            <label className="form-label">Amount (₹)</label>
            <input
              type="number"
              className="form-control"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)} // Update 'amount'
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Date</label>
            <input
              type="date"
              className="form-control"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          {/* Category Select */}
          <div className="mb-3">
            <label className="form-label">Category</label>
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)} // Update 'category'
            >
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Bills">Bills</option>
              <option value="Other">Other</option>
            </select>
          </div>

          

          <button type="submit" className="btn btn-warning w-100">
            Save Expense
          </button>
        </form>
      </div>
    </div>
  );
};


export default Create;