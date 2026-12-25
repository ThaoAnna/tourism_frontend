import React from "react";
import TourCard from "./TourCard";
import type { Tour } from "../../../types";

interface TourListProps {
  tours: Tour[];
  onBookClick: (tour: Tour) => void;
  loading: boolean;
}

const TourList: React.FC<TourListProps> = ({
  tours,
  onBookClick,
  loading,
}) => {
  if (loading) {
    return (
      <div className="tour-grid" aria-busy="true">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="bg-sand-dark rounded-2xl h-[28rem] animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (tours.length === 0) {
    return (
      <div className="text-center py-16 lg:py-20">
        <p className="text-muted text-lg">
          No tours found. Try adjusting your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="tour-grid">
      {tours.map((tour, index) => (
        <TourCard
          key={tour.id}
          tour={tour}
          index={index}
          onBookClick={onBookClick}
        />
      ))}
    </div>
  );
};

export default TourList;
