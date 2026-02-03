import { useState } from "react";
import { Header } from "@/components/layout/Header";

const QrRegistration = () => {
  const [scrollProgress] = useState<number>(0);

  const [selfie, setSelfie] = useState<string | null>(null);
  const [qrImage, setQrImage] = useState<string | null>(null);
  const [screenshots, setScreenshots] = useState<string[]>([]);

  // Convert file to base64
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.readAsDataURL(file);
    });
  };

  // Selfie Upload
  const handleSelfieUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelfie(await fileToBase64(file));
  };

  // QR Upload
  const handleQrUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setQrImage(await fileToBase64(file));
  };

  // Screenshot Upload
  const handleScreenshotUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files || []).slice(0, 2);
    const images = await Promise.all(files.map(fileToBase64));
    setScreenshots(images);
  };

  const downloadImage = (image: string, name: string) => {
    const link = document.createElement("a");
    link.href = image;
    link.download = name;
    link.click();
  };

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
              <li>Please take a selfie.</li>
              <li>
                Kindly fill in the required details (Email is optional).
              </li>
              <li>Click the View button.</li>
              <li>You may then download the images.</li>
            </ol>

            <p className="text-xs text-gray-500 pt-2">
              If multiple children are registered using the same mobile
              number, please repeat registration using the same number
              by scanning the QR code again.
            </p>
          </section>

          {/* Selfie Section */}
          <section className="space-y-2">
            <label className="font-medium text-gray-700">
              Upload Selfie
            </label>

            <input
              type="file"
              accept="image/*"
              capture="user"
              onChange={handleSelfieUpload}
              className="w-full text-sm"
            />

            {selfie && (
              <div className="text-center space-y-2">
                <img
                  src={selfie}
                  className="w-36 h-36 object-cover rounded border mx-auto"
                />
                <button
                  onClick={() =>
                    downloadImage(selfie, "selfie.png")
                  }
                  className="text-xs text-indigo-600 underline"
                >
                  Download Selfie
                </button>
              </div>
            )}
          </section>

          {/* QR Section */}
          <section className="space-y-2">
            <label className="font-medium text-gray-700">
              Upload QR Code
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleQrUpload}
              className="w-full text-sm"
            />

            {qrImage && (
              <div className="text-center space-y-2">
                <img
                  src={qrImage}
                  className="w-36 h-36 object-contain border rounded mx-auto"
                />
                <button
                  onClick={() =>
                    downloadImage(qrImage, "qr-code-tcs.png")
                  }
                  className="text-xs text-indigo-600 underline"
                >
                  Download QR
                </button>
              </div>
            )}
          </section>

          {/* Screenshot Section */}
          <section className="space-y-2">
            <label className="font-medium text-gray-700">
              Upload Form Screenshots
            </label>

            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleScreenshotUpload}
              className="w-full text-sm"
            />

            {screenshots.length > 0 && (
              <div className="grid grid-cols-2 gap-3">
                {screenshots.map((img, index) => (
                  <div key={index} className="text-center">
                    <img
                      src={img}
                      className="w-full h-28 object-cover rounded border"
                    />
                    <button
                      onClick={() =>
                        downloadImage(img, `form${index + 1}.png`)
                      }
                      className="text-xs text-indigo-600 underline"
                    >
                      Download
                    </button>
                  </div>
                ))}
              </div>
            )}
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
