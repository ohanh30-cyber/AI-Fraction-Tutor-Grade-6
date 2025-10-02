
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { StudentData } from '../types';

const MOCK_STUDENTS: StudentData[] = [
    { id: 1, name: 'Budi', progress: 80, confidence: 75, frustrationEvents: 2, lastSeen: 'Online' },
    { id: 2, name: 'Siti', progress: 60, confidence: 45, frustrationEvents: 8, lastSeen: '2 jam lalu' },
    { id: 3, name: 'Eko', progress: 95, confidence: 90, frustrationEvents: 0, lastSeen: 'Online' },
    { id: 4, name: 'Dewi', progress: 40, confidence: 30, frustrationEvents: 12, lastSeen: 'Online' },
    { id: 5, name: 'Joko', progress: 75, confidence: 65, frustrationEvents: 4, lastSeen: '1 hari lalu' },
];


interface DashboardProps {
    onBack: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onBack }) => {

    const strugglingStudents = useMemo(() => {
        return MOCK_STUDENTS.filter(s => s.confidence < 50 || s.frustrationEvents > 5).sort((a,b) => a.confidence - b.confidence);
    }, []);

    const downloadReport = () => {
        let csvContent = "data:text/csv;charset=utf-8,";
        csvContent += "ID,Nama,Kemajuan (%),Kepercayaan Diri (%),Kejadian Frustrasi\n";
        MOCK_STUDENTS.forEach(student => {
            const row = `${student.id},${student.name},${student.progress},${student.confidence},${student.frustrationEvents}`;
            csvContent += row + "\r\n";
        });

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "laporan_kemajuan_kelas.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-bold text-gray-800">Dashboard Guru</h1>
                <button onClick={onBack} className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">Kembali ke Tutor</button>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Charts */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-md">
                    <h2 className="text-2xl font-semibold mb-4 text-gray-700">Tinjauan Kelas</h2>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={MOCK_STUDENTS} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="progress" name="Kemajuan" fill="#8884d8" />
                                <Bar dataKey="confidence" name="Kepercayaan Diri" fill="#82ca9d" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Quick Identification */}
                <div className="bg-white p-6 rounded-2xl shadow-md">
                    <h2 className="text-2xl font-semibold mb-4 text-red-600">Butuh Perhatian</h2>
                     <ul className="space-y-3">
                        {strugglingStudents.length > 0 ? strugglingStudents.map(student => (
                            <li key={student.id} className="p-3 bg-red-50 rounded-lg border border-red-200">
                                <p className="font-bold text-red-800">{student.name}</p>
                                <p className="text-sm text-gray-600">Kepercayaan Diri: {student.confidence}% | Frustrasi: {student.frustrationEvents} kali</p>
                            </li>
                        )) : <p className="text-gray-500">Semua siswa dalam kondisi baik!</p>}
                    </ul>
                </div>

                {/* Students List and Reports */}
                <div className="lg:col-span-3 bg-white p-6 rounded-2xl shadow-md">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-semibold text-gray-700">Daftar Siswa</h2>
                        <button onClick={downloadReport} className="px-5 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">Unduh Laporan</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kemajuan</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kepercayaan Diri</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {MOCK_STUDENTS.map(student => (
                                    <tr key={student.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{student.name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.progress}%</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.confidence}%</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${student.lastSeen === 'Online' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                                {student.lastSeen}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
