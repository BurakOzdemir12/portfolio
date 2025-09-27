import React, {Suspense, useState} from 'react'
import {myProjects} from "../constants/index.js";
import {Canvas} from "@react-three/fiber";
import {Center, OrbitControls, PerspectiveCamera} from "@react-three/drei";
import CanvasLoader from "../components/CanvasLoader.jsx";
import DemoComputer from "../components/DemoComputer.jsx";
import {FaGithub} from 'react-icons/fa6';

const Projects = () => {
    const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
    const projectCount = myProjects.length;

    const handleNavigation = (direction) => {
        setSelectedProjectIndex((prevIndex) => {
            if (direction === 'previous') {
                return prevIndex === 0 ? projectCount - 1 : prevIndex - 1;
            } else {
                return prevIndex === projectCount - 1 ? 0 : prevIndex + 1;
            }
        })
    }
    const currentProject = myProjects[selectedProjectIndex];

    return (<section id="projects" className="c-space my-20">
        <p className="head-text text-gray_gradient ">Projects</p>
        <div className="grid lg:grid-cols-2 grid-cols-1 mt-12 gap-5 w-full">
            <div className="flex flex-col gap-5 relative sm:p-10 py-10 px-5 shadow-2xl shadow-black-200">
                <div className="absolute top-0 right-0">
                    <img src={currentProject.spotlight} alt="spotlight"
                         className="w-full h-96 object-cover rounded-xl"/>
                </div>
                <div className="p-3 backdrop-filter backdrop-blur-3xl w-fit rounded-lg"
                     style={currentProject.logoStyle}>
                    <img src={currentProject.logo} alt="logo" className="max-w-full h-10 shadow-sm"/>
                </div>
                <div className="flex flex-col gap-5 text-white-600 my-5">
                    <p className="text-white text-2xl font-semibold animatedText">
                        {currentProject.title}
                    </p>
                    <p className=" grid-subtext ">
                        {currentProject.desc}
                    </p>
                    <p className="grid-subtext ">
                        {currentProject.subdesc}
                    </p>
                </div>
                <div className="flex items-center justify-between flex-wrap gap-0">
                    <div className="flex items-center gap-3">
                        {currentProject.tags.map((tag, index) => (<div key={index} className="tech-logo ">
                            <img src={tag.path} alt={tag.name}/>
                        </div>))}
                    </div>
                    <a className={`cursor-pointer flex items-center gap-2 text-neutral-400 ${currentProject.repo ? '' : 'hidden'} `}
                       href={currentProject.repo} target="_blank" rel="noreferrer">
                        <FaGithub size={25}/>
                    </a>
                    <a className={`cursor-pointer flex items-center gap-2 text-neutral-400 ${currentProject.href ? '' : 'hidden'} `}
                       href={currentProject.href} target="_blank" rel="noreferrer">
                        <p>Check Live</p>
                        <img src="/assets/arrow-up.png" alt="arrow" className="w-3 h-3"/>

                    </a>
                </div>
                <div className="flex justify-between items-center mt-5">
                    <button className="arrow-btn arrow-gradient"
                            onClick={() => handleNavigation('previous')}>
                        <img src="/assets/left-arrow.png" alt="left arrow" className="w-4 h-4"/>
                    </button>
                    <button className="arrow-btn arrow-gradient"
                            onClick={() => handleNavigation('next')}>
                        <img src="/assets/right-arrow.png" alt="right arrow" className="w-4 h-4"/>
                    </button>
                </div>
            </div>
            <div className="border  border-neutral-700 bg-neutral-800 rounded-lg h-96 md:h-full">
                <Canvas shadows={false} dpr={[1, 1.5]}
                        gl={{
                            antialias: false,
                            powerPreference: 'high-performance',
                            alpha: true,
                            stencil: false,
                            depth: true,
                            preserveDrawingBuffer: false
                        }}
                        onCreated={({gl}) => {
                            gl.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
                        }}
                >
                    <PerspectiveCamera makeDefault position={[0, 0, 100]}/>
                    <ambientLight intensity={Math.PI / 2}/>
                    <directionalLight position={[10, 10, 5]}/>
                    <Center>
                        <Suspense fallback={<CanvasLoader/>}>
                            <group scale={2} position={[0, -8, 0]} rotation={[0, 0, 0]}>
                                <DemoComputer texture={currentProject.texture}/>
                            </group>
                        </Suspense>
                    </Center>
                    <OrbitControls
                        target={[0, 0, 0]}
                        maxPolarAngle={Math.PI / 1.7}
                        minPolarAngle={Math.PI / 3}
                        enableZoom={false}/>
                </Canvas>
            </div>
        </div>
    </section>)
}
export default Projects
