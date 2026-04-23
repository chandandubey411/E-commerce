import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'Us'}/>
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt=''/>
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur enim corrupti soluta ea blanditiis? Laborum ipsum ratione odit laboriosam architecto, eos placeat optio nulla, praesentium consequuntur quasi animi inventore? Libero.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum rem aut autem nobis, dicta soluta dignissimos veniam sapiente repellat ipsam molestiae corrupti accusantium? Accusamus corporis quam ratione voluptatum officiis necessitatibus.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quidem unde maiores commodi nulla quam nam dolor ad, voluptas voluptatum. Accusamus doloribus rerum officiis quidem, ut quisquam numquam ex officia suscipit!</p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Impedit ad eius ipsam perferendis! Fugit, ratione hic. Sequi inventore magni, libero molestiae porro totam distinctio consectetur doloremque impedit ut nostrum eum!</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Impedit ad eius ipsam perferendis! Fugit, ratione hic. Sequi inventore magni, libero molestiae porro totam distinctio consectetur doloremque impedit ut nostrum eum!</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Impedit ad eius ipsam perferendis! Fugit, ratione hic. Sequi inventore magni, libero molestiae porro totam distinctio consectetur doloremque impedit ut nostrum eum!</p>
        </div>
      </div>

      <NewsletterBox/>
    </div>
  )
}

export default About