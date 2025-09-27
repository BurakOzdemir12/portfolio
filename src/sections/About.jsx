import React, {useState} from 'react'
import Globe from "react-globe.gl";
import Button from "../components/Button.jsx";

const About = () => {
    const CV_URL = "https://drive.google.com/uc?export=download&id=1idxejPXVzaR7tTXEy2ntS3KB-PbQGD--"
    const CV_URL2 = "https://drive.google.com/uc?export=download&id=11hFzWlMp5D6rpkF02MAj2Ng8wyKdWIdo"
    const [hasCopied, setHasCopied] = useState(false);
    const handleCopy = () => {
        navigator.clipboard.writeText("burakozdemir.1223@gmail.com");
        setHasCopied(true);
        setTimeout(() => {
            setHasCopied(false);
        }, 2000)
    }
    return (<section id="about" className="c-space my-20 mb-25">
        <p className="head-text text-gray_gradient mb-5 ">About Me</p>
        <div className="grid xl:grid-cols-3 xl:grid-rows-5 md:grid-cols-2 grid-cols-1 gap-5   h-full">
            <div className="col-span-1 xl:row-span-3">
                <div className="grid-container">
                    <img src="/assets/grid1.png" alt="grid-1" className="w-full sm:-[276px] h-fit object-contain"/>
                    <div className="">
                        <p className="grid-headtext">Hi, I'm Burak</p>
                        <p className="grid-subtext">As a recent graduate with five years of experience in software
                            development,
                            I have honed my skills in Full-Stack web and mobile development.<br/>
                            In addition, I have three years of experience in Unity game development, creating immersive
                            and interactive 3D experiences. </p>
                    </div>
                </div>
            </div>
            <div className="col-span-1 xl:row-span-3">
                <div className="grid-container">
                    <img src="/assets/grid2.png" alt="grid-2" className="w-full sm:w-[276px] h-fit object-contain"/>
                    <div className="">
                        <p className="grid-headtext">Full Stack Development</p>
                        <p className="grid-subtext">I specialize in Js/Ts with a focus on React, Vite and Next.js
                            ecosystems</p>
                        <p className="grid-headtext mt-3">Game Development</p>
                        <p className="grid-subtext">I specialize in Unity C# Game Development with different game
                            genres</p>

                    </div>
                </div>
            </div>
            <div className="col-span-1 xl:row-span-3">
                <div className="grid-container">
                    <div className="rounded-3xl w-full sm:h-[326px} h-fit flex justify-center items-center">
                        <Globe height={326} width={326} backgroundColor="rgba(0,0,0,0)" showAtmosphere showGraticules
                               globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                               bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                               labelsData={[{
                                   lat: 39, lng: 32, text: "I'm here!", color: 'white', size: 100
                               }]}/>
                    </div>
                    <div className="">
                        <p className="grid-headtext">Open to work remotely across all world</p>
                        <p className="grid-subtext">I'm based in Ankara, Turkiye</p>
                        <a href="#contact">

                        <Button  name="Contact Me" isBeam containerClass="w-full mt-10  "/>
                        </a>
                    </div>
                </div>
            </div>
            <div className="xl:col-span-2 xl:row-span-2">
                <div className="grid-container">
                    <img src="/assets/grid3.png" alt="grid-3" className="w-full sm:h-[266px] h-fit object-contain"/>
                    <div>
                        <p className="grid-headtext">My thoughts on future</p>
                        <p className="grid-subtext">I love working in different areas and software, solving problems,
                            and
                            building things through code.</p>
                    </div>
                </div>
            </div>
            <div className="xl:col-span-1 xl:row-span-2">
                <div className="grid-container ">
                    <img src="/assets/grid4.png" alt="grid-4"
                         className="w-full sm:h-[276px] sm:object-top md:h-[126px] h-fit object-cover"/>
                    <div className="space-y-2">
                        <p className="grid-subtext text-center">Contact Me</p>
                        <div className="copy-container flex-col " onClick={handleCopy}>
                            <img src={hasCopied ? 'assets/tick.svg' : 'assets/copy.svg'} alt=""/>
                            <p className="lg:text-xl md:text-xl font-medium text-gray_gradient text-white">burakozdemir.1223@gmail.com</p>
                            <a className=" mt-5 grid-subtext lg:text-lg md:text-xl font-medium text-gray_gradient text-white"
                               target="_blank"
                               rel="noopener" href="https://brk12.itch.io/"> My Games on Itch.io
                            </a>
                                <a
                                    className=" mt-2 grid-subtext lg:text-lg md:text-xl font-medium text-gray_gradient text-white"
                                    target="_blank"
                                    rel="noopener" href={CV_URL}> Game Developer CV ⬇️
                                </a>
                                <a
                                    className=" mt-2 grid-subtext lg:text-lg md:text-xl font-medium text-gray_gradient text-white"
                                    target="_blank"
                                    rel="noopener" href={CV_URL2}> FullStack Developer CV ⬇️
                                </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </section>)
}
export default About
