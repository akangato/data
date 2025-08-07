import { useState } from 'react';
import {
  PieChart, Pie, Cell, Tooltip,
  BarChart, Bar, XAxis, YAxis,
  LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, Radar,
  ResponsiveContainer
} from 'recharts';

const dataCaleg = [
  { Kecamatan: "Bangsal", Nama_Caleg: "CALEG A", Jumlah_Suara: 144 },
  { Kecamatan: "Bangsal", Nama_Caleg: "CALEG B", Jumlah_Suara: 72 },
  { Kecamatan: "Bangsal", Nama_Caleg: "CALEG C", Jumlah_Suara: 53 },
  { Kecamatan: "Bangsal", Nama_Caleg: "CALEG D", Jumlah_Suara: 41 },
  { Kecamatan: "Bangsal", Nama_Caleg: "CALEG E", Jumlah_Suara: 32 },
  { Kecamatan: "Dlanggu", Nama_Caleg: "CALEG A", Jumlah_Suara: 132 },
  { Kecamatan: "Dlanggu", Nama_Caleg: "CALEG B", Jumlah_Suara: 95 },
  { Kecamatan: "Dlanggu", Nama_Caleg: "CALEG C", Jumlah_Suara: 67 },
  { Kecamatan: "Dlanggu", Nama_Caleg: "CALEG D", Jumlah_Suara: 45 },
  { Kecamatan: "Dlanggu", Nama_Caleg: "CALEG E", Jumlah_Suara: 34 }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AA336A', '#8884d8'];

export default function DashboardCaleg() {
  const [keyword, setKeyword] = useState('');
  const [filteredData, setFilteredData] = useState([]);

  const handleSearch = () => {
    const result = dataCaleg.filter((d) =>
      d.Kecamatan.toLowerCase().includes(keyword.toLowerCase())
    );
    setFilteredData(result);
  };

  const pieData = Object.values(
    filteredData.reduce((acc, cur) => {
      acc[cur.Nama_Caleg] = acc[cur.Nama_Caleg] || { name: cur.Nama_Caleg, value: 0 };
      acc[cur.Nama_Caleg].value += cur.Jumlah_Suara;
      return acc;
    }, {})
  );

  const barData = pieData;
  const lineData = pieData.map((d, i) => ({ hari: `Caleg ${i + 1}`, suara: d.value }));
  const radarData = pieData.map((d) => ({ subject: d.name, A: d.value, fullMark: 200 }));

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-2xl font-bold">Dashboard e-Riset Caleg DPR RI Mojokerto</h1>

      <div className="flex gap-2">
        <input
          type="text"
          className="border p-2 rounded w-full"
          placeholder="Masukkan kata kunci kecamatan (misal: Bangsal)"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button onClick={handleSearch} className="bg-blue-600 text-white px-4 rounded">
          Cari
        </button>
      </div>

      {filteredData.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-lg font-semibold mb-2">Diagram Pie: Suara per Caleg</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">Bar Chart: Total Suara</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData} layout="vertical">
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip />
                <Bar dataKey="value" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">Line Chart: Tren Suara Caleg</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={lineData}>
                <XAxis dataKey="hari" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="suara" stroke="#8884d8" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">Radar Chart: Kekuatan Suara</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <Radar name="Suara" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
