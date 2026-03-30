"use client"
import React from 'react'
import Link from 'next/link';
import { FaKeyboard } from "react-icons/fa";
import { cards } from '@/data/helpdesk';

const HelpDesk = () => {
    return (
        <div className='help-desk py-5'>
            <div className='helpdesk-text text-center mx-auto'>
                <h3 className=''><span><FaKeyboard color='#00c057'/></span>TypingSpeedCheck | Your Free Typing Practice Hub</h3>
                <div className="helpdesk-des">
                    <h2 className="heading-text">
                        Master the Art of <span className="highlight">Fast Typing</span>
                    </h2>
                    <p className='sm:my-5 my-4'>Improve your typing speed and accuracy with our free WPM test, structured typing practice, and expert resources — all in one place.</p>
                </div>
            </div>
            <div className="container sm:py-5">
                <div className="row g-4 justify-content-center">
                    {cards.map((item, index) => (
                        <div key={index} className="col-12 col-md-6 col-lg-4">
                             <Link href={`/blogs/${item.id}`} className='link-blog'>
                            <div className="helpdesk-card p-5 h-100 rounded">
                                <div className="desk-icon text-light mb-3">{item.icon}</div>
                                <h5 className="desk-title text-light my-4">{item.title}</h5>
                                <p className="desk-des  mt-4 mb-5">{item.des}</p>
                                <Link  href={`/blogs/${item.id}`}  className="desk-link">
                                    {item.link} →
                                </Link>
                            </div>
                               </Link>
                        </div>
                    ))}
                    
                </div>
            </div>
        </div>
    )
}

export default HelpDesk

