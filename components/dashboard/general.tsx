// components/GeneralStats.tsx
'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight,Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';

interface GeneralStat {
  products: number;
  investors: number;
  students: number;
  walletBalance: string;
  cardNumber: string;
  cardName: string;
  lastDays: number;
}

const dummyData: GeneralStat[] = [
  {
    products: 2345,
    investors: 234,
    students: 3920,
    walletBalance: '23,992,874.0',
    cardNumber: '5679',
    cardName: 'CARD 02',
    lastDays: 200,
  },
  {
    products: 1500,
    investors: 120,
    students: 3000,
    walletBalance: '15,000,000.0',
    cardNumber: '1234',
    cardName: 'CARD 01',
    lastDays: 180,
  },
  {
    products: 3000,
    investors: 400,
    students: 5000,
    walletBalance: '50,000,000.0',
    cardNumber: '9876',
    cardName: 'CARD 03',
    lastDays: 150,
  },
  {
    products: 4000,
    investors: 300,
    students: 4500,
    walletBalance: '30,000,000.0',
    cardNumber: '4321',
    cardName: 'CARD 04',
    lastDays: 120,
  },
  {
    products: 500,
    investors: 50,
    students: 800,
    walletBalance: '5,000,000.0',
    cardNumber: '8765',
    cardName: 'CARD 05',
    lastDays: 90,
  },
];

const GeneralStats: React.FC = () => {
  const [dataIndex, setDataIndex] = useState(0);
  const [isBalanceVisible, setIsBalanceVisible] = useState(true);

  const nextData = () => {
    setDataIndex((prevIndex) => (prevIndex + 1) % dummyData.length);
  };

  const prevData = () => {
    setDataIndex((prevIndex) => 
      prevIndex === 0 ? dummyData.length - 1 : prevIndex - 1
    );
  };

  const toggleBalanceVisibility = () => {
    setIsBalanceVisible(!isBalanceVisible);
  };

  const data = dummyData[dataIndex];

  return (
    <div className=" w-full max-[900px]:bg-white max-[900px]:p-3 max-[900px]:pb-5 max-[900px]:mt-4 max-[900px]:mb-5  max-[900px]:rounded-[2px]">
      <div className=" flex justify-between items-center mb-4">
        <h2 className=" font-plus-jakarta-sans font-semibold text-xs max-[900px]:text-[15px] capitalize text-[#333333] py-2.5 max-[900px]:py-2  ">General Stats</h2>
        <div className="flex gap-2 max-[900px]:hidden ">
          <button
            onClick={prevData}
            className="border-[0.5px] border-[rgba(211,211,211,0.3)] rounded-[28px] w-[34px] h-[34px] flex items-center justify-center  bg-gray-100 hover:bg-gray-200 transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft className="w-4 h-4 text-gray-600" />
          </button>
          <button
            onClick={nextData}
            className="border-[0.5px] border-[rgba(211,211,211,0.3)] rounded-[28px] w-[34px] h-[34px] flex items-center justify-center  bg-gray-100 hover:bg-gray-200 transition-colors"
            aria-label="Next"
          >
            <ChevronRight className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>


      <div className="  flex max-[900px]:flex-col gap-4  overflow-x-auto max-[900px]:overflow-x-hidden max-[900px]:overflow-y-hidden flex-nowrap scrollbar-hide">

        <div className="border-[0.4px] border-[#e4e4e7] rounded-[10px]   pl-5 pr-4 pt-4 pb-5  flex gap-6 max-[900px]:gap-5 min-w-[371px] max-[900px]:min-w-[0px]  max-[900px]:px-3 max-[900px]:py-5">
          <div className=" h-[81px] w-[81px] bg-white rounded-xl flex items-center justify-center ">
 
            <Image
                src="/general-stat-logo.png"
                alt="General Stat Logo"
                width={81}
                height={81}
                className=" w-full h-full rounded-2xl object-cover"
                style={{ backgroundColor: "#f4f4f4" }}
            />
         
            
          </div>
          <div className="flex flex-col ">
            <div className='flex  justify-between mb-3'>
                <div className=' flex flex-col'>
                    <div className=" font-plus-jakarta-sans font-bold text-[14px] max-[900px]:text-[13px] leading-[157%] text-[#18181b] text-3xl  mb-1">
                    {data.products.toLocaleString()}
                    </div>
                    <div className=" font-plus-jakarta-sans font-light text-xs text-[#18181b] ">Products</div>
                </div>
                <span className=''>
                    <Image
                        src="/dot-Icon.png"
                        alt="Dot Icon"
                        width={18}
                        height={5}
                        className="object-contain stroke-2 stroke-[#d4d4d8]"
                    />
                </span>

            </div>
            
            <div className="flex   gap-14 max-[900px]:gap-3.5">
              <div className="flex text-sm text-gray-900 gap-1">
                <span className="font-plus-jakarta-sans font-bold text-[13px] leading-[150%] text-[#333333]">{data.investors}</span>{' '}
                <span className="font-light text-xs text-[#52525b] font-plus-jakarta-sans text-[13px] leading-[150%]  "> Investors</span>
              </div>
              <div className="flex text-sm text-gray-900 gap-1">
                <span className="font-plus-jakarta-sans font-semibold text-[13px] leading-[150%] text-[#333333]">{data.students}</span>{' '}
                <span className="font-light text-xs text-[#52525b] font-plus-jakarta-sans text-[13px] max-[900px]:text-[12px] leading-[150%] "> Students</span>
              </div>
            </div>
          </div>
        </div>

        <div className=" border-[0.4px] border-[#e4e4e7] rounded-[10px]     px-7 py-5 flex flex-col min-w-[194px]">
          <div className="flex items-center justify-between gap-3 mb-2">
            <span className="font-plus-jakarta-sans font-medium text-[11px] max-[900px]:text-[13px] capitalize text-[#546678]  ">Wallet Balance</span>
            <span className='flex items-center'>
                <button
                onClick={toggleBalanceVisibility}
                className="font-plus-jakarta-sans font-semibold text-[16px] text-[#333333]  hover:text-gray-900 transition-colors "
                aria-label={isBalanceVisible ? 'Hide balance' : 'Show balance'}
                >
                {isBalanceVisible ? (
                    <Eye className="w-5 h-5" />
                ) : (
                    <Image src="/eyeclosed.png" alt="Eye Closed" width={17} height={9} />
                )}
                </button>
            </span>
          </div>
          <div className="font-plus-jakarta-sans font-semibold text-[16px] text-[#333333] mb-3">
            {isBalanceVisible ? (
              `₦ ${data.walletBalance}`
            ) : (
              <span className="blur-sm select-none">₦ {data.walletBalance}</span>
            )}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 ">
            <span className="w-1.5 h-1.5 bg-gray-900 rounded-full"></span>
            <span className='font-plus-jakarta-sans font-normal text-[11px] capitalize text-center text-[rgba(41,45,50,0.7)]'>Last {data.lastDays} Days</span>
          </div>
        </div>


        <div className=" border-[0.4px] border-[#e4e4e7] rounded-[10px]     pt-[18px] pb-[12px] px-3 max-[900px]:py-[11px] max-[900px]:px-3 flex flex-col justify-between min-w-[145px] max-[900px]:min-w-[145px]">
          <div className='border-b border-gray-300/50'>
            <div className="text-left font-plus-jakarta-sans font-semibold text-[9px] max-[900px]:text-[12px] uppercase  text-[rgba(41,45,50,0.4)]  mb-2">{data.cardName}</div>
            <div className="font-plus-jakarta-sans font-medium text-[11px] max-[900px]:text-[14px] text-center max-[900px]:text-left text-[#404040] mt-2 mb-2.5">
              **** **** **** {data.cardNumber}
            </div>
          </div>
    
            <button className="font-plus-jakarta-sans font-bold text-[9px] max-[900px]:text-[11px] uppercase text-[#454545] w-full py-2.5 px-3 bg-green-300 hover:bg-green-400  rounded-lg transition-colors shadow-[0_0_8px_0_rgba(0,0,0,0.05)] bg-[linear-gradient(179deg,rgba(14,170,79,0.97)_0%,rgba(14,170,79,0.12)_100%)] mt-3">
                Manage my Cards
            </button>

        </div>
      </div>
    </div>
  );
};

export default GeneralStats;
