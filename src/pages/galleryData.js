// Replace null with an imported photograph, or a URL under /gallery/ in public/.
// Optional fields: title, caption, captionPosition ("side" or "bottom"), ratio.
export const galleryData = [
    {
        id: "stroke", title: "Technology-Enabled Stroke Rehabilitation: Bedside to Stride", date: "November 18, 2026",
        images: [
            { id: "stroke-1", src: null, ratio: "4 / 3", title: "", caption: "", captionPosition: "bottom" },
            { id: "stroke-2", src: null, ratio: "3 / 4", title: "", caption: "", captionPosition: "side" },
            { id: "stroke-3", src: null, ratio: "16 / 9" }
        ]
    },
    {
        id: "investigators", title: "All-Investigator Meeting and Research Showcase Event", date: "October 26, 2026",
        images: [
            { id: "investigators-1", src: null, ratio: "16 / 9" },
            { id: "investigators-2", src: null, ratio: "4 / 5" },
            { id: "investigators-3", src: null, ratio: "4 / 3" }
        ]
    },
    {
        id: "workshop", title: "Medical Device Innovation Workshop", date: "March 18, 2026",
        images: [
            { id: "workshop-1", src: null, ratio: "3 / 4" },
            { id: "workshop-2", src: null, ratio: "16 / 9" },
            { id: "workshop-3", src: null, ratio: "4 / 3" }
        ]
    }
];
