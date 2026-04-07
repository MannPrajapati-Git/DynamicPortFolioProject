// import React from 'react';

// const ContactForm = () => {
//   return (
//     <section className="py-40 bg-white">
//       <div className="max-w-3xl mx-auto text-center ">
//         <h2 className="text-4xl font-bold animate-left text-[#4F46E5] mb-2">Let's Talk</h2>
//         <p className="text-gray-600 mb-10 animate-right">I'd love to hear from you. Drop me a message!</p>

//         <form
//           action="https://usebasin.com/f/ecec4335982a"
//           method="POST"
//           className="space-y-6 text-left animate-right"
//         >
//           {/* Hidden fields */}
//           <input type="hidden" name="_captcha" value="false" />
//           <input
//             type="hidden"
//             name="_autoresponse"
//             value="Thanks for reaching out! I will get back to you shortly."
//           />

//           {/* Your Name */}
//           <div>
//             <label className="block mb-2 text-sm font-medium text-gray-700">Your Name</label>
//             <input
//               type="text"
//               name="name"
//               required
//               className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
//             />
//           </div>

//           {/* Your Email */}
//           <div>
//             <label className="block mb-2 text-sm font-medium text-gray-700">Your Email</label>
//             <input
//               type="email"
//               name="email"
//               required
//               className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
//             />
//           </div>

//           {/* Your Message */}
//           <div>
//             <label className="block mb-2 text-sm font-medium text-gray-700">Your Message</label>
//             <textarea
//               name="message"
//               rows="5"
//               required
//               className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
//             ></textarea>
//           </div>

//           {/* Submit Button */}
//           <div className="text-center">
//             <button
//               type="submit"
//               className="px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow-md hover:scale-105 transition-all duration-300"
//             >
//               Send Message
//             </button>
//           </div>
//         </form>
//       </div>
//     </section>
//   );
// };

// export default ContactForm;



import React from 'react';

const ContactForm = () => {
  return (
    <section id="contact" className="py-20 md:py-32 px-6 sm:px-12 lg:px-20 bg-[#f8fafc]">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-[32px] md:rounded-[48px] p-8 md:p-16 shadow-xl shadow-indigo-100/50 border border-indigo-50/50">
          <div className="text-center mb-12">
            <h2 className="gradient-text text-4xl font-bold animate-left text-[#6366F1] mb-4">Let's Talk</h2>
            <p className="hero-role text-gray-600 mb-6 animate-right">I'd love to hear from you. Drop me a message!</p>
            <div className="w-16 h-1 bg-gradient-to-r animate-right from-indigo-400 to-purple-400 mx-auto rounded-full"></div>
          </div>
        <form
          action="https://usebasin.com/f/ecec4335982a"
          method="POST"
          className="space-y-6 text-left animate-right"
        >
          {/* Hidden fields */}
          <input type="hidden" name="_captcha" value="false" />
          <input
            type="hidden"
            name="_autoresponse"
            value="Thanks for reaching out! I will get back to you shortly."
          />

          {/* Your Name */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">Your Name</label>
            <input
              type="text"
              name="name"
              required
              className="w-full p-3 border-[1.5px] border-[#A855F7] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
            />
          </div>

          {/* Your Email */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">Your Email</label>
            <input
              type="email"
              name="email"
              required
              className="w-full p-3 border-[1.5px] border-[#A855F7] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
            />
          </div>

          {/* Your Message */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">Your Message</label>
            <textarea
              name="message"
              rows="5"
              required
              className="w-full p-3 border-[1.5px] border-[#A855F7] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-[#6366F1] to-[#A855F7] text-white font-semibold shadow-md hover:scale-105 transition-all duration-300"
            >
              Send Message
            </button>
          </div>
        </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
