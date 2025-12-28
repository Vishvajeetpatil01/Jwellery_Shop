import { useState } from "react";

interface Props {
  src: string;
  alt?: string;
}

const ImageLazyZoom = ({ src, alt }: Props) => {
  const [zoom, setZoom] = useState(false);

  return (
    <>
      <div className="relative cursor-zoom-in" onClick={() => setZoom(true)}>
        <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover" />
      </div>

      {zoom && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setZoom(false)}>
          <img src={src} alt={alt} className="max-w-full max-h-full object-contain" />
        </div>
      )}
    </>
  );
};

export default ImageLazyZoom;
