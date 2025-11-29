// src/components/ContactForm.jsx
import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "emailjs-com";

export default function ContactForm() {
  const form = useRef();
  const [isSent, setIsSent] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_vn4tt6d", // ✅ Replace with your EmailJS Service ID
        "template_aj3lqxo", // ✅ Replace with your EmailJS Template ID
        form.current,
        "pTt2wU6YJfvz_ERlZ" // ✅ Replace with your EmailJS Public Key
      )
      .then(
        () => {
          setIsSent(true);
          form.current.reset();
          setTimeout(() => setIsSent(false), 4000);
        },
        () => {
          alert("❌ Something went wrong, please try again!");
        }
      );
  };

  return (
    <div className="w-full flex flex-col items-center py-10 px-4 
    [filter:drop-shadow(0_0_6px_rgba(255,255,255,0.8))]
    ">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-bold text-white mb-7"
      >
        Contact Me
      </motion.h2>

    <motion.p
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className=" font-bold text-white mb-11"
      >
        I’d love to connect! Whether you have a project in mind, an opportunity,
        or just want to say hi, feel free to reach out.
      </motion.p>

      <motion.form
        ref={form}
        onSubmit={sendEmail}
        className="space-y-8 w-full max-w-lg"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <motion.input
          type="text"
          name="from_name"
          placeholder="Your Name"
          required
          className="w-full p-3 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-teal-400"
          whileFocus={{ scale: 1.02 }}
        />

        <motion.input
          type="email"
          name="from_email"
          placeholder="Your Email"
          required
          className="w-full p-3 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-teal-400"
          whileFocus={{ scale: 1.02 }}
        />

        <motion.textarea
          name="message"
          rows="5"
          placeholder="Your Message"
          required
          className="w-full p-3 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-teal-400"
          whileFocus={{ scale: 1.02 }}
        />

        <motion.button
          type="submit"
          className="w-full p-3 rounded-lg bg-teal-500 hover:bg-teal-600 transition text-white font-semibold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Send Message
        </motion.button>
      </motion.form>

      {/* ✅ Popup animation */}
      <AnimatePresence>
        {isSent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-800 text-center p-6 rounded-xl shadow-xl"
            >
              <h3 className="text-2xl font-bold text-green-400 mb-2">
                ✅ Sent Successfully!
              </h3>
              <p className="text-gray-300">
                Thank you, I’ll reply as soon as possible.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
