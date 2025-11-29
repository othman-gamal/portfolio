// src/components/Contact.jsx
import React from "react";
import ContactForm from "./ContactForm";
import SocialLinks from "./SocialLinks";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-6 py-16
       bg-[radial-gradient(circle,white_1.5px,transparent_1.5px)]
                 [background-size:35px_35px]  animate-moveDots
      "
    >
      
      <ContactForm />
      <SocialLinks />
    </section>
  );
}
