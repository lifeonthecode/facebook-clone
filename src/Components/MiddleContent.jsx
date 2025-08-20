import React from 'react';
import { FcGallery } from 'react-icons/fc';
import { GrEmoji } from 'react-icons/gr';
import { MdVideoCall } from 'react-icons/md';



const stories = [
    {
        name: 'albert frank',
        story: '/stories_1.jpg',
    },
    {
        name: 'jenny marzia',
        story: '/stories_2.jpg',
    },
    {
        name: 'maria watt',
        story: '/stories_3.jpg',
    },
    {
        name: 'john carls',
        story: '/stories_4.jpg',
    },
    {
        name: 'Dong',
        story: '/stories_5.jpg',
    },
];


const contents = [
    {
        profile: '/profile_1.jpg',
        name: 'John Snow',
        title: 'it is coming snow',
        content: '/content_1.jpg'
    },
    {
        profile: '/profile.jpg',
        name: 'Dong',
        title: 'it is coming summer',
        content: '/content_1.jpg'
    },
    {
        profile: '/profile_1.jpg',
        name: 'John Snow',
        title: 'it is coming snow',
        content: '/content_1.jpg'
    },
    {
        profile: '/profile.jpg',
        name: 'Dong',
        title: 'it is coming summer',
        content: '/content_1.jpg'
    },
]

const MiddleContent = () => {
    return (
        <div className='w-full h-auto bg-[#edecf1] p-8 flex items-center justify-center'>

            <div className="max-w-[750px] w-full">

                <div className="flex flex-col gap-6">

                    {/* top  */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-10">
                            <h4 className='text-lg text-[#73767b] font-roboto font-extrabold capitalize'>stories</h4>
                            <button className='text-base text-[#1579f3] font-roboto font-medium capitalize cursor-pointer'>see all</button>
                        </div>

                        {/* stories wrapper  */}
                        <div className="flex items-center justify-between gap-2 5">
                            {
                                stories?.map((item, index) => (
                                    <div key={index} className='max-w-[121px] w-full max-h-[217px] h-full relative'>
                                        <img className='max-w-[121px] w-full min-h-[217px] h-full object-cover rounded-xl' src={item?.story} alt={item?.name} />
                                        <h4 className='absolute bottom-5 left-3 text-base text-white font-roboto font-medium capitalize'>{item?.name}</h4>
                                    </div>
                                ))
                            }
                        </div>
                    </div>

                    {/* middle  */}
                    <div className="flex flex-col w-full bg-white drop-shadow-xl p-3.5 rounded-lg">
                        <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#d9d9d9]">
                            <img className='w-[44px] h-[44px] rounded-full object-cover' src="/profile.jpg" alt="profile image" />
                            <form className='w-full'>
                                <input className='w-full h-[43px] rounded-4xl bg-[#edecf1] text-[#73767d] placeholder-[#73767b] outline-0 pl-3' type="text" placeholder='What is on your mind, Minsara?' />
                            </form>
                        </div>

                        <div className="flex items-center gap-8 justify-between pt-2.5">
                            <div>
                                <button className='flex items-center gap-2.5 text-lg text--[#73767b] font-semibold font-roboto capitalize cursor-pointer'><MdVideoCall size={'2rem'} color='orange' /> live video</button>
                            </div>
                            <div>
                                <button className='flex items-center gap-2.5 text-lg text--[#73767b] font-semibold font-roboto capitalize cursor-pointer'><FcGallery size={'2rem'} color='orange' /> photo/video</button>
                            </div>
                            <div>
                                <button className='flex items-center gap-2.5 text-lg text--[#73767b] font-semibold font-roboto capitalize cursor-pointer'><GrEmoji size={'2rem'} color='orange' /> felling/activity</button>
                            </div>
                        </div>
                    </div>



                    {/* bottom  */}
                    <div className='flex flex-col gap-5'>
                        {
                            contents?.map((item, index) => (
                                <div key={index} className='flex flex-col'>
                                    <div>
                                        <div className="flex flex-col gap-2 5 p-2.5 rounded-t-lg bg-white drop-shadow-lg">
                                            <div className="flex items-center gap-2.5">
                                                <img className='w-[44px] h-[44px] rounded-full object-cover border-3 border-[#1579f1]' src={item?.profile} alt={item?.name} />
                                                <div className="flex flex-col gap-1 5">
                                                    <h4 className='text-base text-[#000000] font-roboto font-bold capitalize'>{item?.name}</h4>
                                                    <span className='text-sm text-[#73767b] font-roboto font-bold'>{5 + index} min</span>
                                                </div>
                                            </div>
                                            <h3 className='text-lg text-[#000000] font-roboto font-semibold capitalize'>{item?.title}</h3>
                                        </div>

                                        <div>
                                            <img src={item?.content} alt={item?.title} />
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>

                </div>
            </div>
        </div>
    );
};

export default MiddleContent;