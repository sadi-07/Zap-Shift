import React from "react";
import image from "../../../assets/service.png"

const services = [
  {
    title: "Express & Standard Delivery",
    text: "We deliver parcels within 24–72 hours in Dhaka, Chattogram, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours.",
  },
  {
    title: "Nationwide Delivery",
    text: "We deliver parcels nationwide with home delivery in every district. Products reach customers within 48–72 hours.",
  },
  {
    title: "Fulfillment Solution",
    text: "We offer customized service with inventory support, order processing, packaging, and after sales support.",
  },
  {
    title: "Cash on Home Delivery",
    text: "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
  },
  {
    title: "Corporate Service",
    text: "Customized corporate services including warehouse & inventory support.",
  },
  {
    title: "Parcel Return",
    text: "Reverse logistics allows customers to return/exchange products with merchants easily.",
  },
];

const Services = () => {
  return (
    <div className="bg-secondary text-white py-16 rounded-3xl px-6 mb-12">
      <h2 className="text-center text-4xl font-extrabold mb-5">Our Services</h2>
      <p className="text-center max-w-2xl mx-auto font-semibold mb-10 opacity-80">
        Enjoy fast, reliable parcel delivery with tracking and zero hassle. From personal packages 
        to business shipments — we deliver on time, every time.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((item, index) => (
          <div
            key={index}
            className={`card shadow-lg p-6 rounded-2xl text-secondary bg-white hover:bg-[#CDEB6D] hover:scale-105 transition}`}
          >
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                {/* Placeholder Icon */}
                {/* <span className="text-2xl">📦</span> */}
                <img src={image} alt="" />
              </div>

              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-base font-semibold opacity-80">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
