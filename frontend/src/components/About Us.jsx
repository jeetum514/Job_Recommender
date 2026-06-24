import React from 'react';

const ContactUs = () => {
    return (
      <div className="bg-gray-200 w-full">
        <div className="container mx-auto p-4 rounded bg-gray-200">
          <h2 className="text-lg font-bold mb-2">Contact Us</h2>
          <div className="flex items-center  mb-2">
            <i className="fas fa-map-marker-alt text-gray-500 mr-2"></i>
            <p>Butwal, Rupandehi</p>
          </div>

          <div className="flex items-center mb-2">
            <i className="fas fa-phone-alt text-gray-500 mr-2"></i>
            <p>9801100000</p>
          </div>

          <div className="flex items-center mb-2">
            <i className="fas fa-envelope text-gray-500 mr-2"></i>
            <p>jobrecommenderinfo@gmail.com</p>
          </div>

          <div className="flex items-center">
            <i className="fas fa-clock text-gray-500 mr-2"></i>
            <p>Sunday-Friday(9am-5pm)</p>
          </div>

        </div>

      </div>
    );
};

export default ContactUs;
