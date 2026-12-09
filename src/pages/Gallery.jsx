
import React, { useState } from "react";
import { Images } from "lucide-react";
import ScrollProgress from "../components/ScrollProgress.jsx";
import EventsTabs from "../components/EventsTabs.jsx";
import GalleryLightbox from "../components/GalleryLightbox.jsx";
import { galleryData } from "./galleryData.js";
import "./Gallery.css";

const galleryGroups = galleryData
    .map((group) => ({
        ...group,

        images: group.images
            .filter((photo) => photo.src)
            .map((photo) => ({
                ...photo,
                eventTitle: group.title
            }))
    }))
    .filter((group) => group.images.length > 0);

export default function Gallery() {
    const [selectedGroup, setSelectedGroup] = useState(null);
    const [index, setIndex] = useState(-1);

    // Open the first photograph of the selected event
    const openGroup = (group) => {
        setSelectedGroup(group);
        setIndex(0);
    };

    // Automatically generate an event collage
    const renderCollage = (group) => {
        const photos = group.images;
        const count = photos.length;
        const collageType =
            count === 1 ? "single" :
            count === 2 ? "double" :
            count === 3 ? "triple" :
            "multiple";
        return (
            <button
                key={group.id}
                type="button"
                className="centmed-gallery-event"
                onClick={() => openGroup(group)}
                aria-label={`View ${count} photos from ${group.title}`}
            >
                {/* Automatically generated collage */}
                <div
                    className={`centmed-gallery-collage collage-${collageType}`}
                    style={count === 1 ? {aspectRatio:photos[0].ratio || "4 / 3"}: undefined}
                >
                    {photos.map((photo) => (
                        <div
                            key={photo.id}
                            className="centmed-collage-image"
                        >
                            <img
                                src={photo.thumbnail || photo.src}
                                alt={photo.alt || photo.title || group.title}
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                    ))}
                </div>

                {/* Event title and photograph count */}
                <div className="centmed-gallery-event-info">
                    <h3>{group.title}</h3>
                    {group.date && (
                        <p className="centmed-gallery-event-date">
                            {group.date}
                        </p>
                    )}
                    <div className="centmed-gallery-photo-count">
                        <Images size={17} />
                        <span>
                            {count} {count === 1 ? "photo" : "photos"}
                        </span>
                    </div>
                </div>
            </button>
        );
    };
    
    return (
        <div className="events-container centmed-gallery-page">
            <ScrollProgress />
            <h1 className="events-title">
                Events
            </h1>
            <EventsTabs />
            {/* Event-based masonry gallery */}
            <div className="centmed-gallery-masonry">
                {galleryGroups.map(renderCollage)}
            </div>
            {/* Event-specific photograph viewer */}
            <GalleryLightbox
                photos={selectedGroup?.images || []}
                index={index}
                setIndex={setIndex}
            />
        </div>
    );
}
