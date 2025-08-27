import { motion } from "framer-motion";
import { useRef, useState } from "react";

import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { slideIn } from "../utils/motion";
import { SectionWrapper } from "../hoc";
import emailjs from "@emailjs/browser";

// template_49jw5yq
// service_9gvq101
// 3lDtCP31mFt_52s7F

export const Contact = () => {
  const formRef = useRef();
  const [form, setform] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setloading] = useState(false);
  const handlechange = (e) => {
    const { name, value } = e.target;
    setform({ ...form, [name]: value });
  };
  const handlesubmit = (e) => {
    e.preventDefault();
    setloading(true);

    // template_49jw5yq
    // service_9gvq101
    // 3lDtCP31mFt_52s7F

    emailjs
      .send(
        "service_9gvq101",
        "template_49jw5yq",
        {
          from_name: form.name,

          from_email: form.email,

          message: form.message,
        },
        "3lDtCP31mFt_52s7F"
      )
      .then(
        () => {
          setloading(false);
          alert("Thank you. I will get back to you as soon as possible");
          setform({
            name: "",
            email: "",
            message: "",
          });
        },
        (error) => {
          setloading(false);
          console.log(error);
          alert("Something went wrong.");
        }
      );
  };
  return (
    <div className="xl:mt-12 xl:flex-row flex-col-reverse flex gap-10 overflow-hidden">
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75] bg-black-100 p-8 rounded-2xl"
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <div className="mt-8 mb-4 text-white text-[16px] space-y-1">
          <div><span className="font-semibold">Gmail:</span> contact.darshannaik@gmail.com</div>
          <div><span className="font-semibold">Phone:</span> 9880958141</div>
          <div><span className="font-semibold">Location:</span> Udupi, India</div>
        </div>
        <form
          ref={formRef}
          onSubmit={handlesubmit}
          className="mt-4 flex flex-col gap-8"
        >
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handlechange}
              placeholder="what's your name?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handlechange}
              placeholder="what's your email?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Message</span>
            <textarea
              rows={5}
              type="text"
              name="message"
              value={form.message}
              onChange={handlechange}
              placeholder="what do you want to say?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
          </label>
          <button
            type="submit"
            className="bg-tertiary py-3 px-8 outline-none w-fit text-white font-bold shadow-md shadow-primary rounded-xl"
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </motion.div>
      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
  className="xl:flex-1 xl:h-auto md:h-[700px] h-[450px] flex items-center justify-center"
      >
        <div className="flex flex-row items-center gap-6">
          <div className="relative">
            <EarthCanvas />
            {/* Overlay for user info, shown on globe click */}
            <div id="user-info-overlay" className="hidden absolute top-0 left-0 w-full h-full bg-black bg-opacity-90 rounded-2xl flex flex-col items-center justify-center z-10 text-white p-6">
              <div className="text-2xl font-bold mb-2">Darshan Ganesh Naik</div>
              <div className="mb-2">
                <a href="mailto:contact.darshannaik@gmail.com" className="hover:underline text-blue-300">contact.darshannaik@gmail.com</a>
              </div>
              <div className="mb-2">+91 9880958141</div>
              <div className="mb-2 flex flex-wrap gap-3 justify-center">
                <a href="https://www.linkedin.com/in/darshan-naik-aa085427b/" target="_blank" rel="noopener noreferrer" className="hover:text-[#0A66C2]" title="LinkedIn">
                  <i className="fab fa-linkedin text-2xl"></i>
                </a>
                <a href="https://github.com/DARSHANnaik38" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400" title="GitHub">
                  <i className="fab fa-github text-2xl"></i>
                </a>
                <a href="https://www.instagram.com/darshanganesh38/?hl=en" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500" title="Instagram">
                  <i className="fab fa-instagram text-2xl"></i>
                </a>
              </div>
              <div className="mt-2 text-sm text-gray-300">Udupi, Karnataka</div>
              <button id="close-user-info" className="mt-4 px-4 py-2 bg-tertiary rounded hover:bg-primary transition-colors">Close</button>
            </div>
            <script dangerouslySetInnerHTML={{
              __html: `
                document.addEventListener('DOMContentLoaded', function() {
                  var globe = document.querySelector('.relative canvas');
                  var overlay = document.getElementById('user-info-overlay');
                  var closeBtn = document.getElementById('close-user-info');
                  if (globe && overlay && closeBtn) {
                    globe.style.cursor = 'pointer';
                    globe.addEventListener('click', function() {
                      overlay.classList.remove('hidden');
                    });
                    closeBtn.addEventListener('click', function() {
                      overlay.classList.add('hidden');
                    });
                  }
                });
              `
            }} />
          </div>
          <div className="flex flex-col gap-4 ml-2">
            <a href="https://www.linkedin.com/in/darshan-naik-aa085427b/" target="_blank" rel="noopener noreferrer" title="LinkedIn" className="hover:text-[#0A66C2] text-white transition-colors">
              <i className="fab fa-linkedin text-3xl"></i>
            </a>
            <a href="https://github.com/DARSHANnaik38" target="_blank" rel="noopener noreferrer" title="GitHub" className="hover:text-gray-400 text-white transition-colors">
              <i className="fab fa-github text-3xl"></i>
            </a>
            <a href="https://www.instagram.com/darshanganesh38/?hl=en" target="_blank" rel="noopener noreferrer" title="Instagram" className="hover:text-pink-500 text-white transition-colors">
              <i className="fab fa-instagram text-3xl"></i>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};


