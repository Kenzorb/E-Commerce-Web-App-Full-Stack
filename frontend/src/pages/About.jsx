import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewslettterBox from '../components/NewslettterBox'

const About = () => {
    return (
        <div>
            <div className='text-2xl text-center pt-8 border-t'>
                <Title text1={'ABOUT'} text2={'US'} />
            </div>

            <div className='my-10 flex flex-col md:flex-row gap-16'>
                <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
                <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Exercitationem error voluptatibus officiis eum saepe minima velit ex, explicabo tempora, vitae perspiciatis recusandae distinctio, ad excepturi iusto sunt aperiam nemo. Maiores.</p>
                    <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cupiditate incidunt exercitationem voluptas a excepturi quae! Earum nemo error nisi quasi quae expedita! Ex non, ab omnis voluptates corporis reiciendis beatae.</p>
                    <b className='text-gray-800'>Our Mission</b>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fugit expedita non placeat voluptates nisi, aliquam architecto reprehenderit, autem consectetur vel quidem! Quod laborum consectetur nobis, earum vitae tempora a dignissimos.</p>
                </div>
            </div>

            <div className='text-xl py-8'>
                <Title text1={'WHY'} text2={'CHOOSE US'} />
            </div>

            <div className='flex flex-col md:flex-row text-sm mb-20'>
                <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                    <b>Quality Assurance:</b>
                    <p className=''>Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores nemo dicta, quidem temporibus aliquam animi nisi quisquam ea ipsum, odio quibusdam nihil. Beatae dolores nemo eius iste eveniet pariatur voluptatum.</p>
                </div>
                <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                    <b>Convenience:</b>
                    <p className=''>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Saepe facere dolores laudantium, sequi at libero culpa aut maxime magni, provident, voluptatibus mollitia porro facilis praesentium quisquam consequatur laborum ipsa ab.</p>
                </div>
                <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                    <b>Exceptional Customer Service:</b>
                    <p className=''>Lorem ipsum dolor, sit amet consectetur adipisicing elit. At dicta enim eius eos facilis commodi incidunt ea, architecto beatae vel tempora dolores, rem vero ullam quia voluptates obcaecati tempore dolor?</p>
                </div>
            </div>

            <NewslettterBox />
        </div>
    )
}

export default About