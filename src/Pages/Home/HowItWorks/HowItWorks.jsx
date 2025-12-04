import React from "react";
import image from "../../../assets/delivery-van.png"

const steps = [
  { title: "Booking Pick & Drop", text: "From personal packages to business shipments — we deliver on time, every time." },
  { title: "Cash On Delivery", text: "From personal packages to business shipments — we deliver on time, every time." },
  { title: "Delivery Hub", text: "From personal packages to business shipments — we deliver on time, every time." },
  { title: "Booking SME & Corporate", text: "From personal packages to business shipments — we deliver on time, every time." },
];

const HowItWorks = () => {
  return (
    <div className="py-12 max-w-6xl mx-auto">
      <h2 className="text-4xl font-extrabold mb-10 text-secondary">How it Works</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-6 py-12 bg-gray-300 rounded-3xl">
        {steps.map((step, index) => (
          <div key={index} className="card bg-white p-6 shadow-md rounded-2xl  hover:scale-104 transition hover:shadow-xl">
            <div className="w-14 h-14 bg-[#E9F4F4] rounded-full flex items-center justify-center mb-4">
              {/* Placeholder Icon */}
              {/* <span className="text-2xl text-secondary">📍</span> */}
              <img src={image} alt="" />
            </div>

            <h3 className="text-xl font-bold mb-2">{step.title}</h3>
            <p className="text-base opacity-70 font-semibold">{step.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowItWorks;
