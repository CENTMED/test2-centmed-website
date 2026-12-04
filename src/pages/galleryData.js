// Abu Dhabi Biobank Visit
import AbudhabiBiobank26 from "../assets/AbudhabiBiobank26.jpeg";

// Abu Dhabi Future Health Summit 2026
import HealthSummitGroupPhoto from "../assets/HealthSummit26-groupphoto.jpeg";
import HealthSummitCollage from "../assets/HealthSummit-collage.jpeg";
import HealthSummitCollage2 from "../assets/HealthSummit-collage2.jpeg";
import HealthSummitCollage3 from "../assets/HealthSummit-collage3.jpeg";

// Dubai Future Week
import RafaelDiscussion from "../assets/Rafael_in_discussion - November 23, 2026 at 10.19.31.png";
import PanelGroupPhoto from "../assets/Panel_group_photo.jpg";


// Optional fields: title, caption, captionPosition ("side" or "bottom"), ratio.
export const galleryData = [
    // Abu Dhabi Biobank Visit
    {
        id: "biobank-visit-2026",
        title: "When Abu Dhabi Biobank Team Visited CENTMED",
        images: [
            {
                id: "biobank-visit-1",
                src: AbudhabiBiobank26,
                ratio: "16 / 9",
                title: "When Abu Dhabi Biobank Team Visited CENTMED",
                alt: "Abu Dhabi Biobank team visiting CENTMED"
            }
        ]
    },
    // Abu Dhabi Future Health Summit 
    {
        id: "health-summit-2026",
        title: "CENTMED at the Abu Dhabi Future Health Summit 2026",
        images: [
            {
                id: "health-summit-1",
                src: HealthSummitGroupPhoto,
                ratio: "16 / 9",
                title: "CENTMED at the Abu Dhabi Future Health Summit 2026",
                caption: "CENTMED researchers showcased innovative medical devices and prototypes at the NYU Abu Dhabi pavilion at ADNEC, highlighting advances in smart technology, early detection, and preventive healthcare.",
                alt: "CENTMED researchers at the Abu Dhabi Future Health Summit 2026"
            },
            {
                id: "health-summit-2",
                src: HealthSummitCollage,
                ratio: "4 / 3",
                title: "CENTMED at the Abu Dhabi Future Health Summit 2026",
                caption: "Showcasing medical innovations designed to translate laboratory research into everyday clinical practice.",
                alt: "CENTMED exhibition highlights at the Future Health Summit"
            },
            {
                id: "health-summit-3",
                src: HealthSummitCollage2,
                ratio: "4 / 3",
                title: "CENTMED at the Abu Dhabi Future Health Summit 2026",
                caption: "Advancing preventive healthcare through wearable sensors, smart medical technologies, and point-of-care diagnostic platforms.",
                alt: "CENTMED medical technology exhibition"
            },
            {
                id: "health-summit-4",
                src: HealthSummitCollage3,
                ratio: "4 / 3",
                title: "CENTMED at the Abu Dhabi Future Health Summit 2026",
                caption: "Supporting the UAE's vision for a proactive, technology-driven healthcare ecosystem through translational medical research.",
                alt: "Highlights from the Abu Dhabi Future Health Summit 2026"
            }
        ]
    },
    // Dubai Future Week 
    {
        id: "dubai-future-week-2026",
        title: "CENTMED at Dubai Future Week",
        images: [
            {
                id: "dubai-future-week-1",
                src: RafaelDiscussion,
                ratio: "4 / 3",
                title: "CENTMED at Dubai Future Week",
                alt: "Prof. Rafael Song participating in a discussion at Dubai Future Week"
            },
            {
                id: "dubai-future-week-2",
                src: PanelGroupPhoto,
                ratio: "16 / 9",
                title: "CENTMED at Dubai Future Week",
                alt: "Dubai Future Week panel group photograph"
            }
        ]
    },
];
