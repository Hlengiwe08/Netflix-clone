import { X } from 'lucide-react';

interface TrailerModalProps {
  trailerKey: string;
  onClose: () => void;
}

const TrailerModal = ({ trailerKey, onClose }: TrailerModalProps) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center px-4">
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white bg-black/50 hover:bg-black/80 p-2 rounded-full transition z-10"
      >
        <X size={28} />
      </button>

      <div className="w-full max-w-5xl aspect-video">
        <iframe
          className="w-full h-full rounded"
          src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&controls=1&rel=0`}
          allow="autoplay; encrypted-media; fullscreen"
          allowFullScreen
          title="Trailer"
        />
      </div>
    </div>
  );
};

export default TrailerModal;