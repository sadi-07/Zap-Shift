import React from "react";
import img01 from "../../assets/live-tracking.png"
import img02 from "../../assets/tiny-deliveryman.png"
import img03 from "../../assets/safe-delivery.png"

const FeatureHighlights = () => {
  return (
    <div className="max-w-6xl mx-auto my-15">
      <div className="bg-[#E8ECEF] py-16 px-6 rounded-3xl">

        {/* Top dotted line */}
        <div className="border-t border-dashed border-gray-400 mb-10"></div>

        {/* Card 1 */}
        <div className="bg-white rounded-2xl p-6 flex items-center gap-20 shadow-sm mb-6">
          {/* Left Image Placeholder */}
          <div className="">
            <img className="h-50 w-50" src={img01} alt="" />
          </div>

          {/* Content */}
          <div>
            <h3 className="text-2xl font-bold text-secondary mb-2">
              Live Parcel Tracking
            </h3>
            <p className="text-gray-500 text-base font-semibold max-w-3xl leading-relaxed">
              Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery,
              monitor your shipment’s journey and get instant status updates for complete peace of mind.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl p-6 flex items-center gap-20 shadow-sm mb-6">
          <div>
            <img className="w-45 h-35" src={img02} alt="" />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-secondary mb-2">
              100% Safe Delivery
            </h3>
            <p className="text-gray-500 text-base font-semibold max-w-3xl leading-relaxed">
              We ensure your parcels are handled with the utmost care and delivered securely to their
              destination. Our reliable process guarantees safe and damage-free delivery every time.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl p-6 flex items-center gap-20 shadow-sm mb-6">
          <div>
            <img className="w-50 h-50" src={img03} alt="" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-secondary mb-2">
              24/7 Call Center Support
            </h3>
            <p className="text-gray-500 text-base font-semibold max-w-3xl leading-relaxed">
              Our dedicated support team is available around the clock to assist you with any questions,
              updates, or delivery concerns — anytime you need us.
            </p>
          </div>
        </div>

        {/* Bottom dotted line */}
        <div className="border-b border-dashed border-gray-400 mt-10"></div>
      </div>


      <div className="mt-12 mb-20">
        <div className="bg-secondary h-40">

        </div>
      </div>
    </div>
  );
};

export default FeatureHighlights;
