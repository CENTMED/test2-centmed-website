import React, { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function GalleryLightbox({ photos, index, setIndex }) {
    const ref = useRef(null);
    const photo = photos[index];
    const [position, setPosition] = useState("bottom");
    const [zoom, setZoom] = useState(false);
    useEffect(() => {
        setPosition(photo?.captionPosition === "side" ? "side" : "bottom");
        setZoom(false);
    }, [photo]);
    useEffect(() => {
        const dialog = ref.current;
        if (index >= 0 && !dialog.open) dialog.showModal();
        if (index < 0 && dialog.open) dialog.close();
    }, [index]);
    const move = (delta) => setIndex(i => (i + delta + photos.length) % photos.length);
    const close = () => setIndex(-1);
    const hasCaption = photo && (photo.title || photo.caption);
    return (
        <dialog ref={ref} className="centmed-lightbox" aria-label="Gallery photograph viewer"
            onClose={close} onCancel={close}
            onClick={e => { if (e.target === e.currentTarget) close(); }}
            onKeyDown={e => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); move(e.key === "ArrowLeft" ? -1 : 1); } }}>
            {photo && <div className="centmed-lightbox-inner">
                <header className="centmed-lightbox-toolbar">
                    <span>{index + 1} / {photos.length}</span>
                    <button type="button" onClick={close} aria-label="Close image" autoFocus><X size={24}/></button>
                </header>
                <div className={`centmed-lightbox-figure ${hasCaption && position === "side" ? "caption-side" : ""}`}>
                    <div className={`centmed-lightbox-media ${zoom ? "actual-size" : ""}`}>
                        {photo.src ? <img src={photo.src} alt={photo.alt || photo.title || photo.eventTitle} /> : <div className="centmed-lightbox-placeholder" style={{aspectRatio:photo.ratio || "4 / 3"}} />}
                    </div>
                    {hasCaption && <div className="centmed-lightbox-caption">{photo.title && <h3>{photo.title}</h3>}{photo.caption && <p>{photo.caption}</p>}</div>}
                </div>
                <footer className="centmed-lightbox-toolbar">
                    <button type="button" onClick={() => move(-1)} aria-label="Previous image"><ChevronLeft size={22}/></button>
                    <div className="centmed-lightbox-options">
                        {photo.src && <button type="button" onClick={() => setZoom(v => !v)}>{zoom ? "Fit to screen" : "Actual size"}</button>}
                        {hasCaption && <button type="button" onClick={() => setPosition(v => v === "side" ? "bottom" : "side")}>{position === "side" ? "Caption below" : "Caption beside"}</button>}
                    </div>
                    <button type="button" onClick={() => move(1)} aria-label="Next image"><ChevronRight size={22}/></button>
                </footer>
            </div>}
        </dialog>
    );
}
