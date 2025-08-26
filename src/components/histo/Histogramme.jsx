// HistogramSalaireStats.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer} from 'recharts';
// import {BarChart, Bar, XAxis, YAxis, CartesianGrid} from 'recharts';

const HistogramSalaireStats = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost/vue-js/api/index.php?stats=1')
      .then(res => {
        setStats(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erreur lors du chargement des stats :", err);
      });
  }, []);

  if (loading || !stats) return <p>Chargement...</p>;

  const data = [
    { name: 'Minimum ', value: parseFloat(stats.salaire_min) },
    { name: 'Maximum ', value: parseFloat(stats.salaire_max) },
    { name: 'Total ', value: parseFloat(stats.salaire_total) },
  ];

  const colors = ['#36A2EB', '#FF6384', '#4BC0C0'];

  return (
    <div style={{ marginTop: '10%' }} className='row'>

      <div className='col-md-12'>
        <h3 style={{ textAlign: 'center' }} className='text-white'>Répartition des Salaires en PieChart</h3>
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={120} fill="#8884d8" label >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* <div className='col-lg-12'>
        <h3 style={{ textAlign: 'center' }} className='text-center text-white'>Répartition des salaires en BarChart</h3>
              <ResponsiveContainer width="80%" height={400}>
                <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" stroke="#555" />
                  <YAxis stroke="#555" domain={[1000, 'dataMax']} tickCount={6} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="value" name="Salaire Montant: " barSize={60} >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
      </div> */}
    </div>
  );
};

export default HistogramSalaireStats;
