import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const StatCard = ({ title, value }) => (
    <div style={{
        padding: '30px',
        background: 'rgba(255, 255, 255, 0.15)', 
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        textAlign: 'center',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
    }}>
        <h4 style={{ color: '#ffffff', margin: '0', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{title}</h4>
        <h2 style={{ margin: '10px 0 0', fontSize: '2.8rem', color: '#ffffff', fontWeight: 'bold' }}>{value}</h2>
    </div>
);

const Read = () => {
    const navigate = useNavigate();
    const [total, setTotal] = useState(0);

    const fetchTotal = async () => {
        try {
            const res = await axios.get('http://localhost:4000/api/v2/total');
            setTotal(res.data.total || 0);
        } catch (err) { console.log(err); }
    };

    useEffect(() => { fetchTotal(); }, []);

    return (
        <div className="home">
            <header style={{ marginBottom: '30px', textAlign: 'center' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '5px', fontWeight: '900', color: 'white' }}>Dashboard 👋</h1>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem' }}>Your financial summary.</p>
            </header>

          
            <div style={{ 
                maxWidth: '900px', 
              
                background: 'orange', 
                padding: '40px 20px', 
                borderRadius: '50px',
                boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
                margin: '0 auto' 
            }}>
             
                <div style={{ marginBottom: '30px' }}>
                    <StatCard
                        title="Total Expenses"
                        value={"₹" + total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    />
                </div>

               
                <div style={{
                    background: '#ffffff',
                    padding: '30px',
                    borderRadius: '30px',
                    textAlign: 'center',
                }}>
                    <h3 style={{ color: '#1e293b', fontWeight: '700', marginBottom: '20px' }}>Manage Your Records</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <button
                            onClick={() => navigate('/add')}
                            className="btn w-100"
                            style={{ padding: '15px', background: '#fe6e07', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', fontSize: '1rem' }}
                        >
                            + ADD NEW TRANSACTION
                        </button>
                        <button
                            onClick={() => navigate('/edit')}
                            className="btn btn-outline-dark w-100"
                            style={{ padding: '15px', borderRadius: '12px', fontWeight: 'bold', fontSize: '1rem' }}
                        >
                            VIEW ALL DETAILS
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Read;