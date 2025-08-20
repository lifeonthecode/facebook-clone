import React from 'react';
import { FaUsers } from 'react-icons/fa';



const contacts = [
    {
        name: 'Olivia johnson',
        profile: '/contact_1.jpg'
    },
    {
        name: 'Emily brown',
        profile: '/contact_2.jpg'
    },
    {
        name: 'sophia mortinez',
        profile: '/contact_3.jpg'
    },
    {
        name: 'Jocob Harries',
        profile: '/contact_4.jpg'
    },
    {
        name: 'Olivia johnson',
        profile: '/contact_1.jpg'
    },
    {
        name: 'Emily brown',
        profile: '/contact_2.jpg'
    },
    {
        name: 'sophia mortinez',
        profile: '/contact_3.jpg'
    },
    {
        name: 'Jocob Harries',
        profile: '/contact_4.jpg'
    },
]

const RightSideBar = () => {
    return (
        <div className='max-w-[396px] w-full h-[calc(100vh - 66px)] h-full sticky top-[66px] right-0 overflow-y-auto bg-white drop-shadow-xl px-6 pt-10 pb-4'>

            <div className="flex flex-col gap-10">
                {/* suggested  */}
                <div className='flex flex-col gap-3'>
                    <h4 className='text-lg text-[#73767b] font-roboto font-extrabold capitalize'>suggested</h4>
                    <div className='relative max-h-[360px] w-full h-full'>
                        <img className='w-full max-h-[360px] h-full object-cover rounded-xl' src="/groups.jpg" alt="suggested" />
                        <div className='absolute bottom-10 left-10 flex flex-col gap-2.5'>

                            <button className='flex items-center gap-2.5 text-lg text-white font-roboto font-extrabold capitalize'><span className='p-2.5 bg-white rounded-full'><FaUsers size={'1.5rem'} color='#73767b' /></span> groups</button>
                            <p className='text-base text-white font-roboto font-medium'>New ways to find and join communities.</p>
                            <button className='px-4 py-2 bg-white rounded-lg text-xl text-[#000000] font-medium capitalize cursor-pointer'>find your groups</button>
                        </div>
                    </div>
                </div>


                {/* contacts wrapper  */}
                <div className="flex flex-col gap-5">
                    <h4 className='text-lg text-[#73767b] font-roboto font-extrabold capitalize'>contact</h4>

                    <div className="flex flex-col gap-5">
                        {
                            contacts?.map((item, index) => (
                                <div key={index} className='flex items-center gap-2.5 cursor-pointer'>
                                    <img className='w-[40px] h-[40px] rounded-full object-cover' src={item?.profile} alt={item?.name} />
                                    <h4 className='text-lg text-[#3c4147] font-roboto font-semibold capitalize'>{item?.name}</h4>
                                </div>
                            ))
                        }
                    </div>
                </div>

            </div>
        </div>
    );
};

export default RightSideBar;