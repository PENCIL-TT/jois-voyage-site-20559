import React from 'react';

const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfMCc8_TbeNV_imO6nE93-kDbQsO04b84hi7NcA8fwfG9iCAg/viewform?usp=sharing&ouid=116612619853503459710';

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
