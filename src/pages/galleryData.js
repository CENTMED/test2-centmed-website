
// AUTOMATIC EVENT PHOTOGRAPH IMPORTS

// Import all photographs from eventPictures
// and its event subfolders.

const eventPhotos = import.meta.glob(
    "../assets/eventPictures/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
);

const createGalleryImages = (
    folderName,
    eventId,
    title,
    caption = "",
    ratio = "4 / 3"
) => {
    const folderPath = `../assets/eventPictures/${folderName}/`;

    return Object.entries(eventPhotos)
        .filter(([path]) => path.startsWith(folderPath))
        .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
        .map(([path, src], index) => ({
            id: `${eventId}-${index + 1}`,
            src,
            ratio,
            title,
            caption,
            alt: `${title} - Photograph ${index + 1}`
        }));
};

export const galleryData = [
    {
        id: "biobank-visit-2026",
        title: "When Abu Dhabi Biobank Team Visited CENTMED",
        images: createGalleryImages(
            "AbuDhabiBiobank2026",
            "biobank",
            "When Abu Dhabi Biobank Team Visited CENTMED",
            "",
            "3 / 4"
        )
    },

    {
        id: "dubai-future-week-2026",
        title: "CENTMED at Dubai Future Week",
        images: createGalleryImages(
            "DubaiFutureWeek2026",
            "dubai-future-week",
            'CENTMED at Dubai Future Week - CENTMED was honored to participate in a pivotal roundtable discussion focused on "The Next Human Body Chapter."',
            "",
            "16 / 9"
        )
    },

    {
        id: "health-summit-2026",
        title: "CENTMED at the Abu Dhabi Future Health Summit 2026",
        images: createGalleryImages(
            "FutureHealthSummit2026",
            "health-summit",
            "CENTMED Showcases Medical Innovations at Abu Dhabi Future Health Summit 2026!",
            "",
            "4 / 3"
        )
    },

    {
        id: "westem-career-fair-2026",
        title: "CENTMED at the WeSTEM Research Career Fair",
        sourceLink: "https://lnkd.in/p/gEHmPcbt",
        images: createGalleryImages(
            "WeSTEM2026",
            "westem",
            "CENTMED at the WeSTEM Research Career Fair",
            "",
            "4 / 3"
        )
    },

    {
        id: "investigators-2026",
        title: "CENTMED All-Investigator Meeting and Research Showcase Event",
        date: "October 26, 2026",
        // sourceLink: "https://drive.google.com/drive/folders/1wp6GiV-S5A8A9RSHQH_6_ZFAirAzHb1u?usp=drive_link",
        images: createGalleryImages(
            "AllInvestigator2026",
            "investigators",
            "Photos from CENTMED All-Investigator Meeting and Research Showcase event",
            "",
            "16 / 9"
        )
    },

    {
        id: "tric-research-conclave-2026",
        title: "T-RIC X IMPACT Research Conclave & ANRF Grantee Meet",
        sourceLink: "https://www.linkedin.com/feed/update/urn:li:activity:7485051576051748864",
        images: createGalleryImages(
            "TRIC2026",
            "tric",
            "Prof. Rafael (Yong-Ak) Song representing CENTMED at the T-RIC X IMPACT Research Conclave & ANRF Grantee Meet at Sree Chitra Tirunal Institute for Medical Sciences and Technology (SCTIMST), Thiruvananthapuram",
            "",
            "4 / 3"
        )
    },

    {
        id: "advisory-board-2026",
        title: "Inaugural CENTMED Advisory Board Meeting",
        date: "January 8–9, 2026",
        sourceLink: "https://www.linkedin.com/feed/update/urn:li:activity:7419099118549057537",
        displayAtBottom: true,
        images: createGalleryImages(
            "AdvisoryBoard2026",
            "advisory-board",
            "Highlights from the inaugural CENTMED Advisory Board Meeting held on January 8–9, 2026, at NYU Abu Dhabi",
            "",
            "4 / 3"
        )
    }
];

export default galleryData;
