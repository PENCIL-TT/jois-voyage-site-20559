import { Header } from "@/components/layout/Header";
import { useState } from "react";

const QrRegistration = () => {
  const [scrollProgress] = useState<number>(0);

  return (
    <>
      {/* Header */}
      <Header scrollProgress={scrollProgress} />

      <main className="min-h-screen bg-gradient-to-br from-indigo-900 via-slate-900 to-black pt-24 pb-16 px-4 flex justify-center">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 space-y-6">

          {/* Greeting */}
          <section className="text-center space-y-2">
            <h1 className="text-xl font-semibold">
              Greetings from JOIS
            </h1>
            <p className="text-sm text-gray-600">
              Junior Odyssey International School
            </p>
            <p className="text-sm text-gray-500">
              Thank you for being part of{" "}
              <strong>TCS Chennai Family Day 2026</strong>.
            </p>
          </section>

          {/* Instructions */}
          <section className="bg-gray-50 border rounded-xl p-4 space-y-2">
            <h2 className="font-semibold text-gray-800">
              Instructions
            </h2>

            <ol className="text-sm text-gray-600 list-decimal list-inside space-y-1">
              <li>Scan QR Code</li>
              <li>Register With Mobile Number</li>
              <li>Kindly take a selfie of the child.</li>
              <li>
                Kindly fill in the required details (Email is optional).
              </li>
              <li>Click "My Photos" button.</li>
              <li>You may then download the images.</li>
            </ol>

            <p className="text-xs text-gray-500 pt-2">
              If multiple children are registered using the same mobile
              number, please repeat registration using the same number
              by scanning the QR code again.
            </p>
          </section>

          {/* QR Code Display */}
          <section className="space-y-4 text-center">
            <h3 className="font-medium text-gray-700">
              Scan QR Code or Click Below
            </h3>

            {/* Clickable QR Code */}
            <a
              href="https://www.jioaicloud.com/events/sign-up?event_id=c03d1ae4-aa1f-4327-af0a-e47e44eeac5f"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/qr-code-tcs.png"
                alt="QR Code"
                className="w-40 h-40 object-contain mx-auto border rounded-lg shadow cursor-pointer hover:scale-105 transition"
              />
            </a>

            {/* Visit Button */}
            <a
              href="https://www.jioaicloud.com/events/sign-up?event_id=c03d1ae4-aa1f-4327-af0a-e47e44eeac5f"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-indigo-600 text-white px-5 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
            >
              Click Here to Register
            </a>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-4 text-sm">
        © 2026 JOIS – Junior Odyssey International School. All Rights Reserved.
      </footer>
    </>
  );
};

export default QrRegistration;
