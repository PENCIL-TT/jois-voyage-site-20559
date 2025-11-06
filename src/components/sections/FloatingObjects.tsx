export const FloatingObjects = () => {
  const objects = [
    { emoji: "✏️", duration: "15s", delay: "0s", left: "10%", size: "text-4xl" },
    { emoji: "📚", duration: "20s", delay: "2s", left: "25%", size: "text-3xl" },
    { emoji: "📖", duration: "18s", delay: "4s", left: "40%", size: "text-5xl" },
    { emoji: "🖍️", duration: "22s", delay: "1s", left: "60%", size: "text-4xl" },
    { emoji: "🖊️", duration: "16s", delay: "3s", left: "75%", size: "text-3xl" },
    { emoji: "✂️", duration: "19s", delay: "5s", left: "85%", size: "text-4xl" },
    { emoji: "🎨", duration: "17s", delay: "2.5s", left: "50%", size: "text-5xl" },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
      {objects.map((obj, index) => (
        <div
          key={index}
          className={`absolute ${obj.size}`}
          style={{
            left: obj.left,
            animation: `float ${obj.duration} ease-in-out infinite`,
            animationDelay: obj.delay,
            top: "-10%",
          }}
        >
          {obj.emoji}
        </div>
      ))}
    </div>
  );
};
