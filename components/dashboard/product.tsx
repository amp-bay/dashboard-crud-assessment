
'use client';

import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';


ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ChartDataLabels);

const ProductDashboard: React.FC = () => {
  // Dummy data for products
  const dummyProducts = [
    {
      id: "product_1",
      name: "Product Designer",
      abbr: "PD",
      students: 233,
      status: "Open",
      percentage: 92,
      segments: [
        { value: 1.5, color: '#3D3D3D' },
        { value: 2.5, color: '#3D3D3D' },
        { value: 2.0, color: '#6EDDB4' },
        { value: 2.0, color: '#8AE6C5' },
        { value: 2.0, color: '#8AE6C5' },
      ]
    },
    {
      id: "product_2",
      name: "Product Manager",
      abbr: "PM",
      students: 12,
      status: "Open",
      percentage: 92,
      segments: [
        { value: 1.5, color: '#3D3D3D' },
        { value: 2.5, color: '#8AE6C5' },
        { value: 2.0, color: '#8AE6C5' },
        { value: 1.0, color: '#8AE6C5' },
      ]
    },
    {
      id: "product_3",
      name: "Front-end Developer",
      abbr: "FE",
      students: 23,
      status: "Closed",
      percentage: 100,
      segments: [
        { value: 2.0, color: '#3D3D3D' },
        { value: 2.0, color: '#3D3D3D' },
        { value: 2.0, color: '#3D3D3D' },
        { value: 2.0, color: '#3D3D3D' },
        { value: 2.0, color: '#3D3D3D' },
        { value: 1.0, color: '#3D3D3D' },
      ]
    },
    {
      id: "product_4",
      name: "Back-end Developer",
      abbr: "BE",
      students: 34,
      status: "Open",
      percentage: 50,
      segments: [
        { value: 1.5, color: '#3D3D3D' },
        { value: 1.5, color: '#8AE6C5' },
      ]
    },
    {
      id: "product_5",
      name: "Scrum Master",
      abbr: "SM",
      students: 400,
      status: "Open",
      percentage: 50,
      segments: [
        { value: 2.0, color: '#3D3D3D' },
        { value: 2.0, color: '#3D3D3D' },
        { value: 2.0, color: '#8AE6C5' },
        { value: 2.0, color: '#8AE6C5' },
        { value: 2.0, color: '#8AE6C5' },
      ]
    },
    {
      id: "product_6",
      name: "Tester",
      abbr: "T",
      students: 100,
      status: "Open",
      percentage: 85,
      segments: [
        { value: 2.0, color: '#3D3D3D' },
        { value: 2.0, color: '#3D3D3D' },
        { value: 2.0, color: '#3D3D3D' },
        { value: 2.0, color: '#8AE6C5' },
      ]
    },
  ];

  // myy bars logics
  const maxSegments = Math.max(...dummyProducts.map(p => p.segments.length));
  const datasets = [];

  for (let i = 0; i < maxSegments; i++) {
    datasets.push({
      data: dummyProducts.map(product => product.segments[i]?.value || 0),
      backgroundColor: dummyProducts.map(product => product.segments[i]?.color || 'transparent'),
      borderRadius: 8,
      borderSkipped: false,
    });
  }

  const data = {
    labels: dummyProducts.map(product => product.abbr),
    datasets: datasets,
  };

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        stacked: true,
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
      },
      y: {
        stacked: true,
        beginAtZero: true,
        max: 12,
        ticks: {
          callback: (value: number) => `${value}M`,
          stepSize: 2,
        },
        grid: {
          color: '#F0F0F0',
        },
        border: {
          display: false,
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: false,
      },
      datalabels: {
        display: (context: any) => {
          const datasetIndex = context.datasetIndex;
          const dataIndex = context.dataIndex;
          const product = dummyProducts[dataIndex];
          return datasetIndex === product.segments.length - 1;
        },
        formatter: (value: any, context: any) => {
          const dataIndex = context.dataIndex;
          return `${dummyProducts[dataIndex].percentage}%`;
        },
        color: '#6B7280',
        font: {
          size: 12,
          weight: 500,
        },
        anchor: 'end',
        align: 'top',
        offset: 4,
      },
    },
  };

  return (
    <div className=" bg-white rounded-[2px] h-full p-3 max-[900px]:mb-">
      <div className='border-[0.2px] max-[900px]:border-0 border-[#d3d3d3] rounded-[5px] h-full  flex flex-col'>
        <div className="flex max-[900px]:flex-col justify-between items-center max-[900px]:items-start mb-4 max-[900px]:mb-6 px-4 pt-4">
          <h2 className="font-plus-jakarta-sans font-semibold text-xs max-[900px]:text-[15px] max-[900px]:justify-start max-[900px]:items-start max-[900px]:mb-4   capitalize text-[#333333] ">Recently Added Products</h2>
          <select className="font-plus-jakarta-sans font-medium text-[11px] text-[#60768a] border-[0.4px] border-[#dfe4e7] rounded-[224px] pl-3.5 pr-1 py-3.5 text-sm focus:outline-none  focus:ring-gray-500">
            <option className=''>Investment / Product</option>
            <option>Loan / Product</option>

          </select>
        </div>
        

        <div className="px-4 mb-4 max-[900px]:mb-6 " style={{ height: '280px' }}>
          <Bar data={data} options={options} />
        </div>


        <div className="flex-1 min-h-0  overflow-auto px-4 pb-4 mt-6 max-[900px]:mt-0 ">
          <table className="min-w-full border-separate border-spacing-y-2">
            <thead className="sticky top-0 bg-[#f9fafb]">
              <tr className="border-b border-gray-200 ">
                <th className="font-plus-jakarta-sans font-medium text-[10px] tracking-[0.02em] text-[#546678] text-left py-3 max-[900px]:pl-2 ">Name</th>
                <th className="font-plus-jakarta-sans font-medium text-[10px] tracking-[0.02em] text-[#546678] text-left py-3 max-[900px]:px-1 ">Abbr</th>
                <th className="font-plus-jakarta-sans font-medium text-[10px] tracking-[0.02em] text-[#546678] text-left py-3 max-[900px]:px-1  ">Students</th>
                <th className="font-plus-jakarta-sans font-medium text-[10px] tracking-[0.02em] text-[#546678] text-left py-3 max-[900px]:px-1  ">Status</th>
                <th className="font-plus-jakarta-sans font-medium text-[10px] tracking-[0.02em] text-[#546678] text-left py-3  max-[900px]:px-1 ">Action</th>
              </tr>
            </thead>
            <tbody>
              {dummyProducts.map((product) => (
                <tr key={product.id} className="border-2 border-blue-400  hover:bg-gray-50 p-2 ">
                  <td className=" font-plus-jakarta-sans font-medium text-[11px] text-justify text-[#333333] py-3 px-2 max-[900px]:px-0 max-[900px]:pl-3 ">{product.name}</td>
                  <td className="font-plus-jakarta-sans font-medium text-[10px] text-justify text-[rgba(69,69,69,0.8)] py-3 ">{product.abbr}</td>
                  <td className="font-plus-jakarta-sans font-medium text-[10px] text-justify text-[rgba(69,69,69,0.8)] py-3 ">{product.students}</td>
                  <td className="font-plus-jakarta-sans font-medium text-[10px] text-justify   text-xs">
                    <span className={product.status === 'Closed' ? 'text-[#ff3d00]' : 'text-[#0eaa4f]'}>
                      {product.status}
                    </span>
                  </td>
                  <td className=" font-plus-jakarta-sans font-semibold text-[10px] text-[#697f96] py-2 ">
                    <button
                      className={`px-3 py-1 rounded-md text-xs ${
                        product.status === 'Closed'
                          ? 'bg-green-100 text-[#0eaa4f] hover:bg-green-200'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {product.status === 'Closed' ? 'Start' : 'Stop'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductDashboard;
