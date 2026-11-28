import React, { useState } from "react";
import ScrollProgress from "../components/ScrollProgress.jsx";
import EventsTabs from "../components/EventsTabs.jsx";
import GalleryLightbox from "../components/GalleryLightbox.jsx";
import { galleryData } from "./galleryData.js";
import "./Gallery.css";

const photos = galleryData.flatMap(group => group.images.map(photo => ({ ...photo, eventTitle: group.title })));

export default function Gallery() {
    const [index, setIndex] = useState(-1);
    const thumbnail = (photo) => (
        <button key={photo.id} type="button" className="centmed-gallery-thumb"
            style={{ aspectRatio: photo.ratio || "4 / 3" }}
            aria-label={`Enlarge ${photo.title || "photograph " + (photos.findIndex(p => p.id === photo.id) + 1)}`}
            onClick={() => setIndex(photos.findIndex(p => p.id === photo.id))}>
            {photo.src && <img src={photo.src} alt={photo.alt || photo.title || "Event photograph"} loading="lazy" />}
        </button>
    );
    return (
        <div className="events-container centmed-gallery-page">
            <ScrollProgress />
            <h1 className="events-title">Events</h1>
            <EventsTabs />
            <div className="centmed-gallery-masonry">
                {photos.map(thumbnail)}
            </div>
            <GalleryLightbox photos={photos} index={index} setIndex={setIndex} />
        </div>
    );
}
