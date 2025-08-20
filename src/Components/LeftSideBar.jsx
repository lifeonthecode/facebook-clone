import React from 'react';


const services = [
    {
        name: 'minsara vithangage',
        image: '/profile.jpg',
    },
    {
        name: 'friends',
        image: '/friends.png',
    },
    {
        name: 'saved',
        image: '/saved.png',
    },
    {
        name: 'memories',
        image: '/memories.png',
    },
    {
        name: 'video',
        image: '/video.png',
    },
    {
        name: 'events',
        image: '/events.png',
    },
    {
        name: 'marketplace',
        image: '/marketplace.png',
    },
    {
        name: 'gaming video',
        image: '/gaming_video.png',
    },
    {
        name: 'support',
        image: '/support.png',
    },
    {
        name: 'see more',
        image: '/down_arrow.png',
    },
];

let date = new Date();
date = date.getFullYear();

const LeftSideBar = () => {
    return (
        <div className='max-w-[404px] w-full h-[calc(100vh - 66px)] h-full sticky top-[66px] left-0 overflow-y-auto bg-white drop-shadow-xl px-8 pt-10 pb-4'>

            <div className="flex flex-col justify-between gap-10 h-full">
                <div className="flex flex-col gap-8">

                    {/* services  */}
                    <div className="flex flex-col gap-6 pb-6 border-b-2 border-[#d9d9d9]">
                        {
                            services?.map((item, index) => (
                                <div key={index} className='flex gap-3 items-center cursor-pointer'>
                                    <img className='w-[30px] h-[30px] object-cover' src={item?.image} alt={item?.name} />
                                    <button className='text-lg text-[#000000] font-roboto font-medium capitalize'>{item?.name}</button>
                                </div>
                            ))
                        }
                    </div>

                    {/* community  */}
                    <div className='flex flex-col gap-6'>
                        <h4 className='text-lg text-[#73767b] font-roboto font-extrabold capitalize'>your shortcuts</h4>
                        <div className="flex items-center gap-3">
                            <img className='w-[44px] h-[44px] object-cover rounded-full' src={'/group_1.jpg'} alt="figma designers community" />
                            <h4 className='text-lg text-[#000000] font-roboto font-medium capitalize'>figma designers community</h4>
                        </div>
                        <div className="flex items-center gap-3">
                            <img className='w-[44px] h-[44px] object-cover rounded-full' src={'/group_2.png'} alt="java q and a" />
                            <h4 className='text-lg text-[#000000] font-roboto font-medium capitalize'>java q and a</h4>
                        </div>
                    </div>


                </div>


                <div>
                    <p className='text-base text-[#73767b] font-roboto font-normal capitalize cursor-pointer'>privacy *  terms * advertising * ad choices * cookies * more * meta &copy; {date}</p>
                </div>
            </div>
        </div>
    );
};

export default LeftSideBar;