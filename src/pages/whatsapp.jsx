import React from 'react'

const Whatsapp = () => {
  return (
    <>
    <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-10 right-10 z-50"
        >
          <img
            src="/whatsapp.png"
            alt="WhatsApp"
            className="w-24 h-24 transition-transform hover:scale-110 cursor-pointer"
          />
        </a>
    </>
  )
}

export default Whatsapp