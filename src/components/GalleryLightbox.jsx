
import React, { useEffect, useRef } from "react";
import {X, ChevronLeft, ChevronRight} from "lucide-react";

export default function GalleryLightbox({photos, index,setIndex}) {
    const ref = useRef(null);
    const photo = photos[index];
    const isOpen = Boolean(photo);

    // Open or close the lightbox
    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (isOpen && !dialog.open) {
            dialog.showModal();
        }
        if (!isOpen && dialog.open) {
            dialog.close();
        }
    }, [isOpen]);

    // Close the photograph viewer
    const close = () => {
        setIndex(-1);
    };

    // Navigate within the selected event

    const move = (delta) => {
        if (photos.length <= 1) return;
        setIndex((currentIndex) => (currentIndex + delta + photos.length) % photos.length);
    };

    return (
        <dialog
            ref={ref}
            className="centmed-lightbox"
            aria-label="Gallery photograph viewer"

            onClose={close}

            onCancel={(e) => {
                e.preventDefault();
                close();
            }}

            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    close();
                }
            }}

            onKeyDown={(e) => {

                if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    move(-1);
                }

                if (e.key === "ArrowRight") {
                    e.preventDefault();
                    move(1);
                }

            }}
        >

            {photo && (
                <div className="centmed-lightbox-inner">
                    {/* Close button */}
                    <header className="centmed-lightbox-toolbar">

                        <button
                            type="button"
                            onClick={close}
                            aria-label="Close image"
                            autoFocus
                        >
                            <X size={24} />
                        </button>
                    </header>
                    {/* Full photograph */}
                    <div className="centmed-lightbox-media">
                        <img
                            key={photo.id}
                            src={photo.src}
                            alt={photo.alt || photo.title || photo.eventTitle}
                        />
                    </div>
                    {/* Photograph navigation and caption */}
                    <footer className="centmed-lightbox-footer">
                        {/* Previous photograph */}
                        <button
                            type="button"
                            onClick={() => move(-1)}
                            aria-label="Previous image"
                            disabled={photos.length <= 1}
                        >
                            <ChevronLeft size={24} />
                            <span>Previous</span>
                        </button>
                        {/* Centered title and caption */}
                        <div
                            className="centmed-lightbox-caption"
                            aria-live="polite"
                        >
                            <h3>
                                {photo.title || photo.eventTitle}
                            </h3>
                            {photo.caption &&photo.caption !== photo.title && ( <p>{photo.caption}</p>)}
                            {/* Photograph counter */}
                            <div className="centmed-lightbox-counter">
                                Photo {index + 1} of {photos.length}
                            </div>
                        </div>
                        {/* Next photograph */}
                        <button
                            type="button"
                            onClick={() => move(1)}
                            aria-label="Next image"
                            disabled={photos.length <= 1}
                        >
                            <span>Next</span>
                            <ChevronRight size={24} />
                        </button>
                    </footer>
                </div>
            )}
        </dialog>
    );
}
