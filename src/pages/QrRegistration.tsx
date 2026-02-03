import { useState } from "react";

const QrRegistration = () => {
  const [qrImage, setQrImage] = useState<string | null>(null);
  const [screenshots, setScreenshots] = useState<string[]>([]);

  // Upload QR Image
  const handleQrUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setQrImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  // Upload Screenshots (Max 3)
  const handleScreenshotsUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files || []).slice(0, 3);

    Promise.all(
      files.map(
        (file) =>
          new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.readAsDataURL(file);
          })
      )
    ).then((images) => setScreenshots(images));
  };

  // Download Image
  const downloadImage = (image: string, name: string) => {
    const link = document.createElement("a");
    link.href = image;
    link.download = name;
    link.click();
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-900 via-slate-900 to-black flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 space-y-6">

        {/* Greeting */}
        <section className="text-center space-y-2">
          <h1 className="text-xl font-semibold">
            Greetings from JOIS
          </h1>
          <p className="text-sm text-gray-600">
            Junior Odyssey International School
          </p>
          <p className="text-sm text-gray-500">
            Thank you for being a part of{" "}
            <strong>TCS Chennai Family Day 2026</strong>.
          </p>
        </section>

        {/* Instructions */}
        <section className="bg-gray-50 border rounded-xl p-4 space-y-2">
          <h2 className="text-sm font-semibold text-gray-800">
            Instructions
          </h2>

          <ol className="text-sm text-gray-600 space-y-1 list-decimal list-inside">
            <li>Please upload the QR image.</li>
            <li>Upload up to three screenshots/images.</li>
            <li>Ensure the images are clear before uploading.</li>
            <li>You may download each uploaded image after preview.</li>
          </ol>

          <p className="text-xs text-gray-500 pt-2">
            If you have more than one child registered with the same mobile
            number, please repeat the process using the same number through
            the QR code.
          </p>
        </section>

        {/* QR Upload */}
        <section className="space-y-2">
          <label className="font-medium text-gray-700">
            Upload QR Image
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
                alt="QR Preview"
                className="w-32 h-32 mx-auto object-contain border rounded"
              />

              <button
                onClick={() =>
                  downloadImage(qrImage, "qr-image.png")
                }
                className="text-xs text-indigo-600 underline"
              >
                Download QR Image
              </button>
            </div>
          )}
        </section>

        {/* Screenshot Upload */}
        <section className="space-y-2">
          <label className="font-medium text-gray-700">
            Upload Screenshots (Maximum 3)
          </label>

          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleScreenshotsUpload}
            className="w-full text-sm"
          />
        </section>

        {/* Screenshot Preview */}
        {screenshots.length > 0 && (
          <section className="grid grid-cols-3 gap-3">
            {screenshots.map((img, index) => (
              <div key={index} className="text-center space-y-1">
                <img
                  src={img}
                  alt={`Screenshot ${index + 1}`}
                  className="w-full h-24 object-cover rounded border"
                />

                <button
                  onClick={() =>
                    downloadImage(
                      img,
                      `screenshot-${index + 1}.png`
                    )
                  }
                  className="text-[10px] text-indigo-600 underline"
                >
                  Download
                </button>
              </div>
            ))}
          </section>
        )}

        {/* Footer */}
        <p className="text-xs text-center text-gray-500">
          For any assistance, please contact the event help desk.
        </p>
      </div>
    </main>
  );
};

export default QrRegistration;
