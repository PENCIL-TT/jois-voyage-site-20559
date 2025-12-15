import React from 'react';

const FORM_URL = 'https://forms.gle/qbDGVzX9rkHoP2Qs5';

const SimpleFormLanding: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-[#090b1e] flex items-center justify-center">
      <div className="w-full h-full max-h-screen">
        {/* Iframe container fills viewport */}
        <iframe
          title="Registration Form"
          src={FORM_URL}
          className="w-full h-full border-0"
          style={{ minHeight: '100vh', background: 'white' }}
        />

        {/* Persistent fallback strip shown below iframe (useful if embedding is blocked) */}
        
      </div>
    </div>
  );
};

export default SimpleFormLanding;
