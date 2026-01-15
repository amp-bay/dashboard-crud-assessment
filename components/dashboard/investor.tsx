// components/LoanInvestorsRequest.tsx
'use client';

import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

interface Request {
  id: string;
  name: string;
  email: string;
  program: string;
  tier: string;
  deadline: string;
  daysRemaining: string;
  amount: string;
  amountNGN: string;
  avatar: string;
}

const baseRequests: Request[] = [
  {
    id: '1',
    name: 'Robert Fox',
    email: 'tanya.hill@example.com',
    program: 'Semicolon',
    tier: 'Tier 01',
    deadline: 'April 28, 2016',
    daysRemaining: '10 days to go',
    amount: '$739.65',
    amountNGN: '₦170,000',
    avatar: 'avatar01.svg',
  },
  {
    id: '2',
    name: 'Cody Fisher',
    email: 'michelle.rivera@example.com',
    program: 'Semicolon',
    tier: 'Tier 01',
    deadline: 'October 31, 2017',
    daysRemaining: '10 days to go',
    amount: '$105.55',
    amountNGN: '₦170,000',
    avatar: 'avatar02.svg',
  },
  {
    id: '3',
    name: 'Kristin Watson',
    email: 'felicia.reid@example.com',
    program: 'Semicolon',
    tier: 'Tier 01',
    deadline: 'May 9, 2014',
    daysRemaining: '10 days to go',
    amount: '$943.65',
    amountNGN: '₦170,000',
    avatar: 'avatar03.svg',
  },
  {
    id: '4',
    name: 'Brooklyn Simmons',
    email: 'willie.jennings@example.com',
    program: 'Semicolon',
    tier: 'Tier 01',
    deadline: 'May 20, 2015',
    daysRemaining: '10 days to go',
    amount: '$854.08',
    amountNGN: '₦170,000',
    avatar: 'avatar04.svg',
  },
  {
    id: '5',
    name: 'Sarah Johnson',
    email: 'sarah.j@example.com',
    program: 'Semicolon',
    tier: 'Tier 02',
    deadline: 'June 15, 2016',
    daysRemaining: '5 days to go',
    amount: '$1,200.00',
    amountNGN: '₦250,000',
    avatar: 'avatar05.svg',
  },
  {
    id: '6',
    name: 'Michael Chen',
    email: 'michael.c@example.com',
    program: 'Semicolon',
    tier: 'Tier 01',
    deadline: 'July 22, 2016',
    daysRemaining: '8 days to go',
    amount: '$650.00',
    amountNGN: '₦150,000',
    avatar: 'avatar06.svg',
  },
  {
    id: '7',
    name: 'Emily Rodriguez',
    email: 'emily.r@example.com',
    program: 'Semicolon',
    tier: 'Tier 03',
    deadline: 'August 10, 2016',
    daysRemaining: '12 days to go',
    amount: '$890.50',
    amountNGN: '₦200,000',
    avatar: 'avatar07.svg',
  },
  {
    id: '8',
    name: 'James Williams',
    email: 'james.w@example.com',
    program: 'Semicolon',
    tier: 'Tier 01',
    deadline: 'September 5, 2016',
    daysRemaining: '15 days to go',
    amount: '$720.00',
    amountNGN: '₦165,000',
    avatar: 'avatar08.svg',
  },
  {
    id: '9',
    name: 'Aisha Patel',
    email: 'aisha.p@example.com',
    program: 'Semicolon',
    tier: 'Tier 02',
    deadline: 'October 18, 2016',
    daysRemaining: '20 days to go',
    amount: '$1,050.00',
    amountNGN: '₦230,000',
    avatar: 'avatar09.svg',
  },
  {
    id: '10',
    name: 'David Kim',
    email: 'david.k@example.com',
    program: 'Semicolon',
    tier: 'Tier 01',
    deadline: 'November 12, 2016',
    daysRemaining: '18 days to go',
    amount: '$580.00',
    amountNGN: '₦140,000',
    avatar: 'avatar10.svg',
  },
  {
    id: '11',
    name: 'Lisa Anderson',
    email: 'lisa.a@example.com',
    program: 'Semicolon',
    tier: 'Tier 03',
    deadline: 'December 1, 2016',
    daysRemaining: '25 days to go',
    amount: '$975.00',
    amountNGN: '₦220,000',
    avatar: 'avatar11.svg',
  },
  {
    id: '12',
    name: 'Robert Martinez',
    email: 'robert.m@example.com',
    program: 'Semicolon',
    tier: 'Tier 02',
    deadline: 'January 8, 2017',
    daysRemaining: '30 days to go',
    amount: '$820.00',
    amountNGN: '₦185,000',
    avatar: 'avatar12.svg',
  },
  {
    id: '13',
    name: 'Olivia Thompson',
    email: 'olivia.t@example.com',
    program: 'Semicolon',
    tier: 'Tier 01',
    deadline: 'February 14, 2017',
    daysRemaining: '7 days to go',
    amount: '$695.00',
    amountNGN: '₦160,000',
    avatar: 'avatar13.svg',
  },
  {
    id: '14',
    name: 'Daniel Brown',
    email: 'daniel.b@example.com',
    program: 'Semicolon',
    tier: 'Tier 03',
    deadline: 'March 20, 2017',
    daysRemaining: '14 days to go',
    amount: '$1,150.00',
    amountNGN: '₦260,000',
    avatar: 'avatar14.svg',
  },
  {
    id: '15',
    name: 'Cody Fisher',
    email: 'michelle.rivera@example.com',
    program: 'Semicolon',
    tier: 'Tier 01',
    deadline: 'October 31, 2017',
    daysRemaining: '10 days to go',
    amount: '$105.55',
    amountNGN: '₦170,000',
    avatar: 'avatar15.svg',
  },
  {
    id: '16',
    name: 'Kristin Watson',
    email: 'mich.rivera@example.com',
    program: 'Semicolon',
    tier: 'Tier 01',
    deadline: 'October 31, 2017',
    daysRemaining: '10 days to go',
    amount: '$105.55',
    amountNGN: '₦170,000',
    avatar: 'avatar16.svg',
  }
];

const ITEMS_PER_PAGE = 4;

// Function to shuffle array randomly
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export default function LoanInvestorsRequest() {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState<'loans' | 'investors'>('loans');

  // Memoize the shuffled data so it doesn't reshuffle on every render
  const investorsData = useMemo(() => shuffleArray(baseRequests), []);

  // Get the appropriate data based on active tab
  const requests = activeTab === 'loans' ? baseRequests : investorsData;

  const totalPages = Math.ceil(requests.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentRequests = requests.slice(startIndex, endIndex);

  const goToPage = (page: number) => {
    setCurrentPage(page);
  };

  const goToPrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handleTabChange = (tab: 'loans' | 'investors') => {
    setActiveTab(tab);
    setCurrentPage(1); 
  };

  return (
    <div className=" w-full h-full flex flex-col bg-white rounded-lg max-[900px]:rounded-[2px] min-h-0    overflow-hidden pt-3 px-6 max-[900px]:px-3 max-[900px]:py-5 max-[900px]:mb-4">
      {/* Header - Fixed */}
      <div  className="flex-shrink-0 flex max-[900px]:flex-col items-center  justify-between max-[900px]:items-start  lg:p-0 border-b ">
        <h2 className="font-plus-jakarta-sans font-semibold text-xs max-[900px]:text-[15px] capitalize text-[#333333] ">
          Loan & Investors Request
        </h2>
        <div className="flex items-center gap-2 max-[900px]:gap-4 lg:mb-3.5">
          <button
            onClick={() => handleTabChange('loans')}
            className={` border-[0.4px] border-[#141a1f] rounded-[224px] text-[#7b8fa3] font-plus-jakarta-sans font-semibold text-[11px] max-[900px]:text-[13px] px-3.5 py-1.5 max-[900px]:p-4 max-[900px]:my-4 lg:px-3.5 lg:py-3.5  transition-colors ${
              activeTab === 'loans'
                ? 'bg-gray-900 text-white'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            Loans
          </button>
          <button
            onClick={() => handleTabChange('investors')}
            className={`font-plus-jakarta-sans lg:font-medium text-[11px] max-[900px]:text-[13px] text-[#7b8fa3] border-[0.4px] border-[#dfe4e7] rounded-[224px]  px-3 py-1.5 max-[900px]:p-4 lg:px-3.5 lg:py-3.5 text-xs  font-medium transition-colors ${
              activeTab === 'investors'
                ? 'bg-gray-900 text-white'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            Investors
          </button>
        </div>
      </div>


      {/* border-4 border-blue-5 */}
      <div  className="   flex-1 min-h-0 overflow-y-auto overflow-x-auto ">
        <table className=" w-full">
          <thead className="bg-#f9fafb-500 bg-[#f9fafb] sticky top-0 z-10 mb-4">
            <tr className="border-b border-gray-100 ">
              <th className="bg-red font-plus-jakarta-sans lg:font-medium text-[11px] lg:tracking-[0.02em] text-[#546678] text-left py-3 px-4 lg:pl-14 lg:py-4 text-xs font-semibold max-[900px]:font-medium uppercase  racking-wider">
                Name
              </th>
              <th className="font-plus-jakarta-sans lg:font-medium text-[11px] lg:tracking-[0.02em] text-[#546678] text-left py-4 px-4 lg:px-6 text-xs font-semibold max-[900px]:font-medium uppercase racking-wider ">
                Program
              </th>
              <th className="font-plus-jakarta-sans lg:font-medium text-[11px] lg:tracking-[0.02em] text-[#546678] text-left py-4 px-4 lg:px-6 lg:py-4 text-xs font-semibold max-[900px]:font-medium uppercase racking-wider ">
                Deadline
              </th>
              <th className="font-plus-jakarta-sans lg:font-medium text-[11px] lg:tracking-[0.02em] text-[#546678] text-left py-4 px-4 lg:px-6 lg:py-4 text-xs font-semibold max-[900px]:font-medium  uppercase tracking-wider">
                Amount
              </th>
              <th className="font-plus-jakarta-sans lg:font-medium text-[11px] lg:tracking-[0.02em] text-[#546678]  text-left py-4 px-4 lg:pr-14 lg:py-4  text-xs font-semibold max-[900px]:font-medium uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className=" divide-y-[0.3px] divide-gray-300/50 bg-white">
            {currentRequests.map((request) => (
              <tr key={request.id} className="hover:bg-gray-50 transition-colors">

                <td className="max-[900px]:py-3 lg:py-0 lg:px-0 mb-3">
                  <div className="flex items-center gap-3 max-[900px]:gap-[7px]">
                    <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
                      <Image
                        src={`/avatars/${request.avatar}`}
                        alt={request.name}
                        width={40}
                        height={40}
                        className="font-plus-jakarta-sans font-semibold text-[11px] text-justify text-[#333333] w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 min-w-0">
                      <span className="text-[12px]  font-medium max-[900px]:font-semibold max-[900px]:text-[11px] text-gray-900 truncate">
                        {request.name}
                      </span>
                      <span className="font-plus-jakarta-sans font-normal text-[12px] max-[900px]:text-[11px] lowercase text-justify text-[#80889d] truncate">
                        {request.email}
                      </span>
                    </div>
                  </div>
                </td>

       
                <td className="py-3 px-4 lg:py-4 lg:px-6">
                  <div className="flex flex-col gap-1.5">
                    <span className="font-plus-jakarta-sans font-semibold text-[12px] max-[900px]:font-semibold max-[900px]:text-[11px] text-justify text-[#333333] ">
                      {request.program}
                    </span>
                    <span className="font-plus-jakarta-sans font-normal text-[12px] max-[900px]:text-[11px] lowercase text-justify text-[#80889d] ">{request.tier}</span>
                  </div>
                </td>


                <td className="py-3 px-4 lg:py-4 lg:px-6">
                  <div className="flex flex-col gap-1.5">
                    <span className="font-plus-jakarta-sans font-semibold text-[12px] max-[900px]:font-semibold max-[900px]:text-[11px] min-w-[120px] text-justify text-[#333333] ">
                      {request.deadline}
                    </span>
                    <span className="font-plus-jakarta-sans font-normal text-[12px] max-[900px]:text-[11px] lowercase text-justify text-[#80889d] ">
                      {request.daysRemaining}
                    </span>
                  </div>
                </td>

         
                <td className="py-3 px-4 lg:py-4 lg:px-6">
                  <div className="flex flex-col gap-1.5">
                    <span className="font-plus-jakarta-sans font-semibold text-[12px] max-[900px]:font-semibold max-[900px]:text-[11px] text-justify text-[#333333] ">
                      {request.amount}
                    </span>
                    <span className="font-plus-jakarta-sans font-normal text-[12px] max-[900px]:text-[11px] lowercase text-justify text-[#80889d] ">
                      {request.amountNGN}
                    </span>
                  </div>
                </td>

                <td className="py-3 px-4 lg:py-4 lg:px-6">
                  <button className="font-plus-jakarta-sans lg:font-semibold text-[10px] text-[#0eaa4f] border-[0.4px] border-[#bdfad6] rounded-[224px] p-[13px]  px-3 py-1 lg:p-4  bg-emerald-50 text-xs lg:text-sm font-medium  hover:bg-emerald-100 transition-colors whitespace-nowrap">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

 
      <div className="flex-shrink-0 flex items-center justify-end max-[900px]:justify-center gap-2 p-4 border-t border-gray-100">
        <button
          onClick={goToPrevious}
          disabled={currentPage === 1}
          className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-4 h-4 lg:w-5 lg:h-5 text-gray-600" />
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => goToPage(page)}
            className={`w-7 h-7 lg:w-8 lg:h-8 rounded-lg text-xs text-[#667085] lg:text-sm font-medium transition-colors ${
              currentPage === page
                ? ' text-black'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={goToNext}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label="Next page"
        >
          <ChevronRight className="w-4 h-4 lg:w-5 lg:h-5 text-gray-600" />
        </button>
      </div>
    </div>
  );
}
