import HeroImg from '../assets/hero1.png';
import { AiOutlineGithub, AiOutlineLinkedin } from "react-icons/ai";

export default function Hero() {
    const config  = {
        subtitle: 'Im a React developer',
        social: {
            github:'https://github.com/muralidharanfed',
            
            linkedin: 'https://linkedin.com/in/muralidharan-r18'
        }
    }


    return <section className='flex  bg-hero flex-col md:flex-row px-5 py-32  justify-center'>
       <div className='bg-hero md:w-1/2 flex flex-col'>
            <h1 className='bg-hero text-white text-6xl font-hero-font'>Hi, <br/> Im <span className='text-black'>R</span> Muralidharan
                <p className='text-2xl'>{config.subtitle}</p>
            </h1>
            <div className='flex py-10'>
                { <a href={config.social.github} className='pr-5 hover:text-white'><AiOutlineGithub size={40} /></a>}
                
                <a href={config.social.linkedin} className='hover:text-white'><AiOutlineLinkedin size={40}/></a>
            </div>
       </div>
       { <img className='md:w-1/3' src={HeroImg} /> }
    </section>
}
