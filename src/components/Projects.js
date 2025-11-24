import websiteImg1 from '../assets/ecommerce-websites.jpg';

import websiteImg3 from '../assets/website-blog.jpg';

export default function Projects() {

    const config = {
        projects : [
            {
                image: websiteImg3,
                description: 'A Crud Operation Website. Built with React Js',
                link: ' https://muralidharanfed.github.io/CRUD-Operations/'
            },
            {
                image: websiteImg1,
                description: 'Electronics Ecommerce website, Built with React js',
                link: 'https://github.com/jvlcode/food'
            },
            // {
            //     image: websiteImg3,
            //     description: ' Website . Built with Next JS and MongoDB',
            //     link: 'https://github.com/jvlcode/blog'
            // }
        ]
    }

    return <section id='projects' className="prj-bg flex  flex-col py-20 px-5 justify-center  text-white">
        <div className="w-full">
            <div className=" prj flex flex-col px-10 py-5">
                <h1 className="pro-p text-4xl border-b-4 border-secondary mb-5 w-[150px] font-bold">Projects</h1>
                <p>These are some of my best projects. I have built these with React. Check them out.</p>
            </div>
        </div>
        <div className="w-full">
            <div className='flex flex-col md:flex-row px-10 gap-5'>
                {config.projects.map((project) => (
                     <div className=' relative'>
                        <img className='h-[200px] w-[500px]' src={project.image}/>
                        <div className='  project-desc'>
                            <p className='text-center px-5 py-5'>{project.description}</p>
                            <div className='flex justify-center'>
                                <a className='btn' target='_blank' href={project.link}>View Project</a>
                            </div>
                        </div>
                    </div>
                ))}
               
               
            </div>
        </div>
    </section>
}