import React from 'react';

const ReviewCard = ({ review }) => {
  return (
    <div className="max-w-sm p-6 rounded-2xl shadow-md bg-white border border-gray-100">
      <div className="text-gray-400 mb-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-6 h-6 opacity-60"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.5 6a7.5 7.5 0 00-7.5 7.5v.75A2.25 2.25 0 005.25 16.5h.75A2.25 2.25 0 008.25 14.25v-.75A3.75 3.75 0 0112 9.75h.75A2.25 2.25 0 0015 7.5V6A2.25 2.25 0 0012.75 3.75H12a7.5 7.5 0 00-1.5.15M19.5 6a7.5 7.5 0 00-7.5 7.5v.75A2.25 2.25 0 0014.25 16.5h.75A2.25 2.25 0 0017.25 14.25v-.75A3.75 3.75 0 0121 9.75h.75A2.25 2.25 0 0024 7.5V6a2.25 2.25 0 00-2.25-2.25H21a7.5 7.5 0 00-1.5.15"
          />
        </svg>
      </div>

      <p className="text-gray-600 leading-relaxed mb-6 text-sm">
        {review?.text}
      </p>

      <div className="border-t border-dashed border-gray-300 my-4" />

      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full bg-teal-900"
        //   style={{ backgroundImage: `url(${review?.avatar})`, backgroundSize: 'cover' }}
        ></div>
        <div>
          <h3 className="font-semibold text-gray-900">{review?.name}</h3>
          <p className="text-xs text-gray-500">{review?.position}</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
