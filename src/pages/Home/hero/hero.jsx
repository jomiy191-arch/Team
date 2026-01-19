<<<<<<< HEAD
import React, { useState } from "react";
import backraund from "./img/backraund.png";
import moc from "./img/moc.png";
import image from "./img/image.png";
import img from "./img/img.png";
import imgs from "./img/imgs.png";
=======
import React, { useState, useEffect } from 'react'
import backraund from './img/backraund.png'
import moc from './img/moc.png'
import image from './img/image.png'
import img from './img/img.png'
import imgs from './img/imgs.png'
import AOS from 'aos'
import 'aos/dist/aos.css'
>>>>>>> 6e12acef8bb41c274f1e0b7d66de69892a0f6f65

function Hero() {
  const [email, setEmail] = useState("");

  const BOT_TOKEN = "8559717239:AAFi8a_mqmJMbKqNp70XyQ2_AEdI9jQfRJ8";
  const CHAT_ID = "7726006989";

<<<<<<< HEAD
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
=======
    useEffect(() => {
        AOS.init({ duration: 800, once: true }) // Animatsiya duration 800ms, faqat bir marta
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!email) return;
>>>>>>> 6e12acef8bb41c274f1e0b7d66de69892a0f6f65

    const message = encodeURIComponent(`New email from Hero form: ${email}`);

    try {
      const res = await fetch(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage?chat_id=${CHAT_ID}&text=${message}`
      );
      const data = await res.json();
      if (data.ok) {
        alert("✅ Email yuborildi");
        setEmail("");
      } else {
        alert("❌ yuborilmadi!");
      }
    } catch (err) {
      console.error(err);
      alert("❌ Error!");
    }
  };

  return (
    <section className="w-full overflow-hidden">
        
      <div
        className="h-screen bg-cover bg-center relative pt-16"
        style={{ backgroundImage: `url(${backraund})` }}
      >
        <div className="flex flex-col items-start justify-center h-full p-6 sm:p-10 lg:p-20 max-w-full lg:max-w-2xl bg-black/30">
          <h1 className="text-[#F5F5F5] font-bold font-['Lexend_Deca'] text-2xl sm:text-3xl lg:text-[50px] leading-snug sm:leading-normal lg:leading-[64px] mb-4 tracking-[0%]">
            Instant collaboration for remote teams
          </h1>
          <p className="text-[#F5F5F5] font-normal font-['Lexend_Deca'] text-sm sm:text-base lg:text-[18px] leading-[22px] sm:leading-6 lg:leading-[27px] mb-6 tracking-[0%]">
            All-in-one place for your remote team to chat, collaborate and track
            project progress.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 w-full"
          >
            <input
              type="text"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-300"
            >
<<<<<<< HEAD
              Get Early Access
            </button>
          </form>
        </div>
      </div>

      {/* Sections */}
      <article className="bg-white p-6 sm:p-10 lg:p-20">
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-20">
          <div className="flex-1">
            <h2 className="text-[#232340E5] font-bold font-['Lexend_Deca'] text-2xl sm:text-3xl lg:text-[36px] leading-snug sm:leading-normal lg:leading-[48px] tracking-[0%] mb-4">
              Chats for your distributed teams
            </h2>
            <p className="text-[#232340E5] font-normal font-['Lexend_Deca'] text-base sm:text-lg lg:text-[20px] leading-relaxed sm:leading-7 lg:leading-[28px] tracking-[0%] mb-4">
              Team combines the immediacy of real-time chat with an email threading
              model. With Team, you can catch up on important conversations while
              ignoring irrelevant ones.
            </p>
            <a
              href="#"
              className="text-blue-600 font-semibold inline-block hover:underline transition-colors duration-300"
            >
              Learn more
            </a>
          </div>
          <div className="flex-1">
            <img src={moc} alt="Mockup" className="w-full max-w-md" />
          </div>
        </div>
      </article>

      <main className="bg-gray-50 p-6 sm:p-10 lg:p-20">
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-16">
          <div className="flex-1">
            <img src={image} alt="Illustration" className="w-full max-w-md" />
          </div>
          <div className="flex-1">
            <h3 className="text-[#232340E5] font-bold font-['Lexend_Deca'] text-2xl sm:text-3xl lg:text-[36px] leading-snug sm:leading-normal lg:leading-[48px] mb-4 tracking-[0%]">
              Chats for your distributed teams
            </h3>
            <p className="text-[#232340E5] font-normal font-['Lexend_Deca'] text-base sm:text-lg lg:text-[20px] leading-relaxed sm:leading-7 lg:leading-[28px] tracking-[0%] mb-4">
              Team combines the immediacy of real-time chat with an email threading
              model. With Team, you can catch up on important conversations while
              ignoring irrelevant ones.
            </p>
            <a
              href="#"
              className="text-blue-600 font-semibold inline-block hover:underline transition-colors duration-300"
            >
              Learn more
            </a>
          </div>
        </div>
      </main>

      {/* Article Section 2 */}
      <article className="bg-white p-6 sm:p-10 lg:p-20">
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-20">
          <div className="flex-1">
            <h2 className="text-[#232340E5] font-bold font-['Lexend_Deca'] text-2xl sm:text-3xl lg:text-[36px] leading-snug sm:leading-normal lg:leading-[48px] tracking-[0%] mb-4">
              Choose how you want to work
            </h2>
            <p className="text-[#232340E5] font-normal font-['Lexend_Deca'] text-base sm:text-lg lg:text-[20px] leading-relaxed sm:leading-7 lg:leading-[28px] tracking-[0%] mb-4">
              In Team, you’ve got all the flexibility to work when, where and how
              it’s best for you. You can easily chat, send audio and video clips, or
              hop on a huddle to talk things out live.
            </p>
            <a
              href="#"
              className="text-blue-600 font-semibold inline-block hover:underline transition-colors duration-300"
            >
              Learn more
            </a>
          </div>
          <div className="flex-1">
            <img src={img} alt="Mockup" className="w-full max-w-md" />
          </div>
        </div>
      </article>

      <main className="bg-gray-50 p-6 sm:p-10 lg:p-20">
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-16">
          <div className="flex-1">
            <img src={imgs} alt="Illustration" className="w-full max-w-md" />
          </div>
          <div className="flex-1">
            <h3 className="text-[#232340E5] font-bold font-['Lexend_Deca'] text-2xl sm:text-3xl lg:text-[36px] leading-snug sm:leading-normal lg:leading-[48px] mb-4 tracking-[0%]">
              Move faster with your Team tools
            </h3>
            <p className="text-[#232340E5] font-normal font-['Lexend_Deca'] text-base sm:text-lg lg:text-[20px] leading-relaxed sm:leading-7 lg:leading-[28px] tracking-[0%] mb-4">
              With your other work apps connected to Team, you can work faster by
              switching tabs less. And with powerful tools like Workflow Builder, you
              can automate away routine tasks.
            </p>
            <a
              href="#"
              className="text-blue-600 font-semibold inline-block hover:underline transition-colors duration-300"
            >
              Learn more
            </a>
          </div>
        </div>
      </main>
    </section>
  );
=======
                <div
                    className="flex flex-col items-start justify-center h-full p-6 sm:p-10 lg:p-20 max-w-full lg:max-w-2xl bg-black/30"
                    data-aos="fade-up"
                >
                    <h1 className="text-[#F5F5F5] font-bold font-['Lexend_Deca'] text-2xl sm:text-3xl lg:text-[50px] leading-snug sm:leading-normal lg:leading-[64px] mb-4 tracking-[0%]">
                        Instant collaboration for remote teams
                    </h1>
                    <p className="text-[#F5F5F5] font-normal font-['Lexend_Deca'] text-sm sm:text-base lg:text-[18px] leading-[22px] sm:leading-6 lg:leading-[27px] mb-6 tracking-[0%]">
                        All-in-one place for your remote team to chat, collaborate and track project progress.
                    </p>

                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full" data-aos="fade-up" data-aos-delay="200">
                        <input
                            type="text"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="flex-1 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                            type="submit"
                            className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-300"
                        >
                            Get Early Access
                        </button>
                    </form>
                </div>
            </div>

            {/* Article Section 1 */}
            <article className="bg-white p-6 sm:p-10 lg:p-20" data-aos="fade-right">
                <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-20">
                    <div className="flex-1" data-aos="fade-up" data-aos-delay="100">
                        <h2 className="text-[#232340E5] font-bold font-['Lexend_Deca'] text-2xl sm:text-3xl lg:text-[36px] leading-snug sm:leading-normal lg:leading-[48px] tracking-[0%] mb-4">
                            Chats for your distributed teams
                        </h2>
                        <p className="text-[#232340E5] font-normal font-['Lexend_Deca'] text-base sm:text-lg lg:text-[20px] leading-relaxed sm:leading-7 lg:leading-[28px] tracking-[0%] mb-4">
                            Team combines the immediacy of real-time chat with an email threading model. With Team, you can catch up on important conversations while ignoring irrelevant ones.
                        </p>
                        <a href="#" className="text-blue-600 font-semibold inline-block hover:underline transition-colors duration-300">
                            Learn more
                        </a>
                    </div>
                    <div className="flex-1" data-aos="zoom-in" data-aos-delay="200">
                        <img src={moc} alt="Mockup" className="w-full max-w-md" />
                    </div>
                </div>
            </article>

            {/* Main Section 1 */}
            <main className="bg-gray-50 p-6 sm:p-10 lg:p-20">
                <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-16">
                    <div className="flex-1" data-aos="fade-right">
                        <img src={image} alt="Illustration" className="w-full max-w-md" />
                    </div>
                    <div className="flex-1" data-aos="fade-left" data-aos-delay="150">
                        <h3 className="text-[#232340E5] font-bold font-['Lexend_Deca'] text-2xl sm:text-3xl lg:text-[36px] leading-snug sm:leading-normal lg:leading-[48px] mb-4 tracking-[0%]">
                            Chats for your distributed teams
                        </h3>
                        <p className="text-[#232340E5] font-normal font-['Lexend_Deca'] text-base sm:text-lg lg:text-[20px] leading-relaxed sm:leading-7 lg:leading-[28px] tracking-[0%] mb-4">
                            Team combines the immediacy of real-time chat with an email threading model. With Team, you can catch up on important conversations while ignoring irrelevant ones.
                        </p>
                        <a href="#" className="text-blue-600 font-semibold inline-block hover:underline transition-colors duration-300">
                            Learn more
                        </a>
                    </div>
                </div>
            </main>

            {/* Article Section 2 */}
            <article className="bg-white p-6 sm:p-10 lg:p-20" data-aos="fade-left">
                <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-20">
                    <div className="flex-1" data-aos="fade-up">
                        <h2 className="text-[#232340E5] font-bold font-['Lexend_Deca'] text-2xl sm:text-3xl lg:text-[36px] leading-snug sm:leading-normal lg:leading-[48px] tracking-[0%] mb-4">
                            Choose how you want to work
                        </h2>
                        <p className="text-[#232340E5] font-normal font-['Lexend_Deca'] text-base sm:text-lg lg:text-[20px] leading-relaxed sm:leading-7 lg:leading-[28px] tracking-[0%] mb-4">
                            In Team, you’ve got all the flexibility to work when, where and how it’s best for you. You can easily chat, send audio and video clips, or hop on a huddle to talk things out live.
                        </p>
                        <a href="#" className="text-blue-600 font-semibold inline-block hover:underline transition-colors duration-300">
                            Learn more
                        </a>
                    </div>
                    <div className="flex-1" data-aos="zoom-in" data-aos-delay="150">
                        <img src={img} alt="Mockup" className="w-full max-w-md" />
                    </div>
                </div>
            </article>

            {/* Main Section 2 */}
            <main className="bg-gray-50 p-6 sm:p-10 lg:p-20">
                <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-16">
                    <div className="flex-1" data-aos="fade-right">
                        <img src={imgs} alt="Illustration" className="w-full max-w-md" />
                    </div>
                    <div className="flex-1" data-aos="fade-left" data-aos-delay="150">
                        <h3 className="text-[#232340E5] font-bold font-['Lexend_Deca'] text-2xl sm:text-3xl lg:text-[36px] leading-snug sm:leading-normal lg:leading-[48px] mb-4 tracking-[0%]">
                            Move faster with your Team tools
                        </h3>
                        <p className="text-[#232340E5] font-normal font-['Lexend_Deca'] text-base sm:text-lg lg:text-[20px] leading-relaxed sm:leading-7 lg:leading-[28px] tracking-[0%] mb-4">
                            With your other work apps connected to Team, you can work faster by switching tabs less. And with powerful tools like Workflow Builder, you can automate away routine tasks.
                        </p>
                        <a href="#" className="text-blue-600 font-semibold inline-block hover:underline transition-colors duration-300">
                            Learn more
                        </a>
                    </div>
                </div>
            </main>

        </section>
    )
>>>>>>> 6e12acef8bb41c274f1e0b7d66de69892a0f6f65
}

export default Hero;
