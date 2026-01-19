import React from 'react'
import backraund from './img/backraund.png'
import moc from './img/moc.png'

function Hero() {
    return (
        <>
            {/* Hero section */}
            <div
                className="h-screen bg-cover bg-center"
                style={{ backgroundImage: `url(${backraund})` }}
            >
                <div className="flex flex-col items-start justify-center h-full p-6 sm:p-10 lg:p-20 max-w-full lg:max-w-2xl">

                    {/* H1 */}
                    <h1 className="text-[#F5F5F5] font-bold font-['Lexend_Deca'] text-2xl sm:text-3xl lg:text-[50px] leading-snug sm:leading-normal lg:leading-[64px] mb-4 tracking-[0%]">
                        Instant collaboration for remote teams
                    </h1>

                    {/* Paragraph */}
                    <p className="text-[#F5F5F5] font-normal font-['Lexend_Deca'] text-sm sm:text-base lg:text-[18px] leading-[22px] sm:leading-6 lg:leading-[27px] mb-6 tracking-[0%]">
                        All-in-one place for your remote team to chat, collaborate and track project progress.
                    </p>

                    {/* Input + Button */}
                    <div className="flex flex-col sm:flex-row gap-3 w-full">
                        <input
                            type="text"
                            placeholder="Email"
                            className="flex-1 p-3 rounded-md border border-gray-300 focus:outline-none"
                        />
                        <button className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-300">
                            Get Early Access
                        </button>
                    </div>
                </div>
            </div>

            {/* Article section */}
            <article className="bg-white p-6 sm:p-10 lg:p-20">
                <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-20">

                    {/* Matn */}
                    <div className="flex-1">
                        <h2 className="text-[#232340E5] font-bold font-['Lexend_Deca'] text-xl sm:text-2xl md:text-3xl lg:text-[50px] leading-snug sm:leading-normal md:leading-[50px] lg:leading-[64px] tracking-[0%] mb-4">
                            Chats for your distributed teams
                        </h2>
                        <p className="text-[#232340E5] font-bold font-['Lexend_Deca'] text-base sm:text-lg md:text-xl lg:text-[50px] leading-relaxed sm:leading-7 md:leading-[50px] lg:leading-[64px] tracking-[0%] mb-4">
                            Team combines the immediacy of real-time chat with an email threading model. With Team, you can catch up on important conversations while ignoring irrelevant ones.
                        </p>
                        <a href="#" className="text-blue-600 font-semibold inline-block hover:underline transition-colors duration-300">
                            Learn more
                        </a>
                    </div>

                    {/* Rasm */}
                    <div className="flex-1">
                        <img src={moc} alt="Mockup" className="w-full max-w-md" />
                    </div>

                </div>
            </article>
        </>
    )
}

export default Hero
