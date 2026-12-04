import React from "react";
import { Typography } from "@mui/material";
import LocalGroceryStoreIcon from '@mui/icons-material/LocalGroceryStore';
import SchoolIcon from '@mui/icons-material/School';
import ScrollReveal from "./ScrollReaveal";
import "../styles/CustomTimeline.css";

type Entry = {
    date: string;
    title: string;
    detail: string;
    icon: React.ReactNode;
};

const formations = [
    {
        date: "2024 - aujourd'hui",
        title: "INSA Lyon",
        detail: "Études d'ingénieur au département Télécommunications",
        icon: <SchoolIcon />,
    },
    {
        date: "S1 2025 - 2026",
        title: "Politehnica Bucarest",
        detail: "Semestre d'échange universitaire",
        icon: <SchoolIcon />,
    },
    {
        date: "2021 - 2024",
        title: "IUT Lyon 1",
        detail: "B.U.T. Informatique, parcours Réalisation d'application",
        icon: <SchoolIcon />,
    },
];

const experiences = [
    {
        date: "Avril - août 2026",
        title: "Groupe Casino · D.S.I.",
        detail: "Stage d'avril à juillet, suivi d'un CDD en août. Réalisation de plusieurs projets au sein de la D.S.I.",
        icon: <LocalGroceryStoreIcon />,
    },
    {
        date: "2023 - 2024",
        title: "Groupe Casino · D.S.I.",
        detail: "Alternance comme développeur Java",
        icon: <LocalGroceryStoreIcon />,
    },
    {
        date: "2023",
        title: "Groupe Casino · D.S.I.",
        detail: "Stage au sein de la direction des systèmes d'information",
        icon: <LocalGroceryStoreIcon />,
    },
];

const JourneyColumn: React.FC<{ title: string; entries: Entry[]; kind: "study" | "work" }> = ({ title, entries, kind }) => (
    <div className={`journeyColumn journeyColumn-${kind}`}>
        <Typography variant="h4" className="journeyHeading">{title}</Typography>
        <div className="journeyTrack">
            {entries.map((entry) => (
                <article className="journeyEntry" key={`${entry.date}-${entry.title}`}>
                    <span className="journeyNode" aria-hidden="true">{entry.icon}</span>
                    <Typography className="journeyDate" variant="caption">{entry.date}</Typography>
                    <Typography className="journeyTitle" variant="h6">{entry.title}</Typography>
                    <Typography className="journeyDetail" color="text.secondary">{entry.detail}</Typography>
                </article>
            ))}
        </div>
    </div>
);

const CustomTimeline: React.FC = () => (
    <section className="journeySection">
        <ScrollReveal>
            <Typography variant="h2">MON PARCOURS</Typography>
            <div className="journeyGrid">
                <JourneyColumn title="Formation" entries={formations} kind="study" />
                <JourneyColumn title="Expériences" entries={experiences} kind="work" />
            </div>
        </ScrollReveal>
    </section>
);

export default CustomTimeline;
