import { AdvancedMarker } from "@vis.gl/react-google-maps";
import { VetClinic } from "@/types/vet";

interface VetMarkerProps {
  vet: VetClinic;
  isSelected?: boolean;
  onClick?: () => void;
}

export default function VetMarker({
  vet,
  isSelected,
  onClick,
}: VetMarkerProps) {
  return (
    <AdvancedMarker position={vet.location} onClick={onClick} title={vet.name}>
      <div
        className={`flex items-center justify-center rounded-full transition-all duration-150 ${
          isSelected
            ? "w-10 h-10 bg-[var(--color-primary)] shadow-lg scale-110"
            : "w-8 h-8 bg-[var(--color-primary)] shadow-md hover:scale-105"
        }`}
      >
        <span className="text-white text-sm" role="img" aria-label="vet marker">
          🐾
        </span>
      </div>
    </AdvancedMarker>
  );
}
