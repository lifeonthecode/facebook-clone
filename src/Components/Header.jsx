import React, { useState } from 'react';
import { CiBellOn, CiSearch } from 'react-icons/ci';
import { FaUsers } from 'react-icons/fa';
import { GoHomeFill, GoVideo } from 'react-icons/go';
import { IoMdSettings } from 'react-icons/io';
import { LuStore } from 'react-icons/lu';
import { PiMessengerLogoLight } from 'react-icons/pi';


const links = [
    <GoHomeFill size={'1.5rem'} />,
    <CiBellOn size={'1.5rem'} />,
    <GoVideo size={'1.5rem'} />,
    '/profile.jpg',
    <LuStore size={'1.5rem'} />,
    <FaUsers size={'1.5rem'} />,
    <PiMessengerLogoLight size={'1.5rem'} />

]

const Header = () => {

    const [active, setActive] = useState(0);
    return (
        <div className='w-full h-[66px] bg-white flex items-center justify-between px-5 drop-shadow-xl sticky top-0 left-0 z-50'>

            {/* logo wrapper  */}
            <div className='flex items-center justify-between gap-3 max-w-[365px] w-full '>
                <a href="/"><img className='w-[40px] h-[40px] object-contain' src="/logo_facebook.png" alt="facebook logo" /></a>

                <form className='max-w-[340px] w-full relative'>
                    <input className='w-full h-[37px] bg-[#edecf1] rounded-4xl outline-0 pl-8 text-[#73767b] text-base font-medium font-roboto placeholder-[#73767b]' type="text" placeholder='Search Facebook' />
                    <button className='absolute top-[50%] transform -translate-y-[50%] left-1.5 text-[#73767b]' type='submit'><CiSearch size={'1.5rem'} /></button>
                </form>
            </div>


            {/* navigation bar  */}
            <div className="flex items-center gap-12 max-w-[617px] w-full">
                {
                    links?.map((item, index) => {
                        if (index === 3) {
                            return <button onClick={() => setActive(index)} className='cursor-pointer'><img className='w-[44px] h-[44px] rounded-full object-cover' src={item} alt="profile" /></button>
                        } else {
                            return (
                                <button onClick={() => setActive(index)} className={`cursor-pointer p-4 ${active === index ? 'text-[#1579f3] border-b-[4px] border-[#1579f3]': 'text-[#73767b]'}`}>{item}</button>
                            )
                        }
                    })
                }
            </div>

            <div>
                <button className='cursor-pointer bg-[#edecf1] p-2 rounded-full'><IoMdSettings size={'1.5rem'} color='#73767b' /></button>
            </div>
        </div>
    );
};

export default Header;