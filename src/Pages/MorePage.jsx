import React from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { Helmet } from 'react-helmet-async';

const MorePage = () => {
   
    return (
    <>
    
     <Helmet><title>Terms & Condition</title></Helmet>
    
    <div className="max-w-4xl mx-auto px-6 py-12 text-gray-700">
      <h1 className="text-3xl font-bold text-center text-purple-700 mb-6">
        Terms & Conditions
      </h1>

      <section className="space-y-6 bg-white p-6 rounded-lg shadow-md">
        <p>
          By subscribing to SubscriptionBox, you agree to the following terms and conditions. Please read them carefully before proceeding with any purchases or usage of our platform.
        </p>

        <div>
          <h2 className="text-xl font-semibold text-indigo-600 mb-2">1. Subscription Agreement</h2>
          <p>
            When you subscribe to a movie box, you agree to receive curated movie content based on your selected preferences and frequency. Subscription plans automatically renew unless canceled.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-indigo-600 mb-2">2. Cancellation Policy</h2>
          <p>
            You may cancel your subscription at any time from your account dashboard. Cancellations must be made before the next billing cycle to avoid charges.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-indigo-600 mb-2">3. User Conduct</h2>
          <p>
            You agree to use the SubscriptionBox platform legally and ethically. Sharing login details, posting offensive reviews, or misusing our service may result in account suspension.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-indigo-600 mb-2">4. Refunds</h2>
          <p>
            Refunds are issued only in cases of duplicate payments or technical issues. If you're unhappy with a box, contact our support for assistance.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-indigo-600 mb-2">5. Changes to Terms</h2>
          <p>
            We reserve the right to update these terms at any time. Continued use of the platform implies acceptance of the latest terms.
          </p>
        </div>

        <div className="text-sm text-gray-500 mt-8">
          Last updated: May 2025
        </div>
      </section>
    </div></>
    );
};

export default MorePage;