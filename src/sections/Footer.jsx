import React from 'react'
import {FaGithub} from 'react-icons/fa6';
import {FaLinkedin} from 'react-icons/fa6';
import {FaItchIo} from 'react-icons/fa6';

const Footer = () => {
    return (<section
        className="mt-20 c-space pt-7 pb-3  border-t border-teal-950  flex justify-between items-center flex-wrap gap-5">
        <div className="text-amber-50 flex gap-2 grid-subtext">
            <p>Terms & Conditions</p>
            <p> | </p>
            <p>Privacy Policy</p>
        </div>
        <div className="flex gap-2 mb-2">
            <div className="">
                <a className="  social-icon " href="https://github.com/BurakOzdemir12">
                    <FaGithub className="size-7 hover:text-neutral-700"/>
                </a>
            </div>
            <div className="">

                <a className="  social-icon  " href="https://www.linkedin.com/in/burak-%C3%B6zdemir-2a8831237/">
                    <FaLinkedin className="size-7 hover:text-blue-500"/>
                </a>
            </div>
            <div className="">

                <a className="  social-icon " href="https://brk12.itch.io/">
                    <FaItchIo className=" size-8 hover:text-red-600"/>
                </a>
            </div>
        </div>
        <p className=" grid-subtext "> © 2025 Burak. All rights reserved.</p>
    </section>)
}
export default Footer
