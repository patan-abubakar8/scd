export const ImageCollage = () => {
  return (
    <div className="w-full max-w-[320px] sm:max-w-[450px] lg:max-w-[500px] flex justify-center items-center mt-6 lg:mt-0">
      {/* 
        We are using a single exported image of the collage to perfectly match the design.
        Please place the exported collage image in the public/ folder as "collage.png".
      */}
      <img 
        src="/collage.png" 
        alt="Ceiling Decorations Collage" 
        className="w-full h-auto object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.1)]" 
      />
    </div>
  );
};
