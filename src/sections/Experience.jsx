import React, {Suspense, useEffect, useRef, useState} from 'react'
import {Canvas} from "@react-three/fiber";
import {workExperiences} from "../constants/index.js";
import {Center, OrbitControls, PerspectiveCamera} from "@react-three/drei";
import CanvasLoader from "../components/CanvasLoader.jsx";
import {Avatar} from "../components/Avatar.jsx";

const Experience = () => {
    const [animationName, setAnimationName] = useState("idle");
    const cameraRef = useRef();

    useEffect(() => {
        if (cameraRef.current) {
            cameraRef.current.lookAt(0, 3.5, 0);
        }
    }, []);
    return (<section id="experience" className="c-space my-20">
        <div className="w-full text-neutral-400">
            <h3 className="head-text">Experience</h3>

            <div className="work-container">
                <div className="work-canvas sm:h-96">
                    <Canvas>
                        <PerspectiveCamera makeDefault position={[0, -20, 17]} fov={16} ref={cameraRef} rotation-y={Math.PI / 2} />
                        <ambientLight intensity={7}/>
                        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1}/>
                        <directionalLight position={[10, 10, 10]} intensity={1}/>
                        <OrbitControls
                            enableZoom={false}
                            enableRotate={false}

                            // maxPolarAngle={Math.PI / 2}
                            // minPolarAngle={Math.PI / 3}
                        />
                        <Center>
                        <Suspense fallback={<CanvasLoader/>}>
                            <group position={[0, -3.5, 0]} rotation={[-Math.PI / 7,0,  0]}>

                            <Avatar
                                scale={3}
                                animationName={animationName}
                            />
                            </group>

                        </Suspense>
                        </Center>
                    </Canvas>
                </div>
                <div className="work-content">
                    <div className="sm:py-10 py-5 sm:px-5 px-2.5">
                        {workExperiences.map(({id, name, pos, icon, duration, title, animation}) => (
                            <div key={id} className="work-content_container"
                                 onClick={() => setAnimationName(animation.toLowerCase())}
                                 onPointerOver={() => setAnimationName(animation.toLowerCase())}
                                 onPointerOut={() => setAnimationName("idle")}
                            >
                                <div className="flex flex-col h-full justify-start items-center py-2">
                                    <div className="work-content_logo">
                                        <img src={icon} alt="Logo" className="w-full  h-full"/>
                                    </div>
                                    <div className="work-content_bar"/>
                                </div>
                                <div className="group sm:p-5 px-2.5 py-5">
                                    <p className="font-bold text-neutral-200 ">
                                        {name}
                                    </p>
                                    <p className="text-sm mb-5">{pos} -- {duration}</p>
                                    <p className="group-hover:text-white  transition ease-in-out duration-500">{title} </p>
                                </div>
                            </div>))}
                    </div>
                </div>
            </div>
        </div>
    </section>)
}
export default Experience
