import { useRef, useState } from 'react';
import { Camera, Heart, Upload } from 'lucide-react';

interface PhotoUploadProps {
  heading: string;
  caption?: string;
  frameStyle?: 'gold' | 'rose';
}

export default function PhotoUpload({ heading, caption, frameStyle = 'gold' }: PhotoUploadProps) {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setPhotoUrl(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleClick = () => inputRef.current?.click();

  return (
    <section className="photo-upload-section">
      <h2 className="photo-upload-heading">{heading}</h2>

      <div className={`photo-frame-wrapper frame-${frameStyle}`}>
        {photoUrl ? (
          <div className="photo-display" onClick={handleClick} title="Click to change photo">
            <img src={photoUrl} alt="Uploaded couple photo" className="photo-img" />
            <div className="photo-overlay-frame">
              <img
                src="/assets/generated/photo-frame.dim_600x600.png"
                alt=""
                className="frame-overlay"
              />
            </div>
            <div className="photo-change-hint">
              <Camera size={16} />
              <span>Change photo</span>
            </div>
          </div>
        ) : (
          <button className="photo-placeholder" onClick={handleClick} type="button">
            <div className="photo-placeholder-icon">
              <Heart size={40} className="placeholder-heart" />
              <Upload size={20} className="placeholder-upload" />
            </div>
            <p className="photo-placeholder-text">Upload your photo</p>
            <p className="photo-placeholder-hint">Click to select an image</p>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      {caption && (
        <div className="photo-caption">
          {caption.split('. ').map((sentence, i) => (
            <p key={i} className="photo-caption-line">
              {sentence.trim().replace(/\.$/, '')}.
            </p>
          ))}
        </div>
      )}
    </section>
  );
}
