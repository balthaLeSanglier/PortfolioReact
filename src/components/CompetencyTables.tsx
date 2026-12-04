import { ArrowDownward } from "@mui/icons-material";
import { Button, Collapse, IconButton, Stack, Typography } from "@mui/material";
import { useState } from "react";
import ScrollReveal from "./ScrollReaveal";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import CompetencyRealiserTable from "./CompetencyRealiserTable";
import CompetencyOptimiserTable from "./CompetencyOptimiserTable";
import CompetencyAdministrerTable from "./CompetencyAdministrerTable";
import CompetencyGererTable from "./CompetencyGererTable";
import CompetencyConduireTable from "./CompetencyConduireTable";
import CompetencyCollaborerTable from "./CompetencyCollaborerTable";

interface SampleArrowProps {
    className?: string;
    style?: React.CSSProperties;
    onClick?: React.MouseEventHandler<HTMLDivElement>;
}
function SampleNextArrow(props: SampleArrowProps) {
    const { style, onClick } = props;
    return (
        <div className={"ArrowNextButton"}
            style={{ ...style, display: "block" }} onClick={onClick}>
            <IconButton  >
                <ArrowDownward />
            </IconButton>
        </div>
    );
}

function SamplePrevArrow(props: SampleArrowProps) {
    const { style, onClick, className } = props;
    return (
        <div
            className={"ArrowPreviousButton"}
            style={{ ...style, display: "block" }} onClick={onClick}>
            <IconButton  >
                <ArrowDownward />
            </IconButton>
        </div>);
}

const CompetencyTables = () => {
    const [showBilan, setShowBilan] = useState(false);
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />
    };
    return (
        <section id="ComptencyTable">
            <ScrollReveal>
                <div className="competencyIntro">
                    <Typography variant="h2">BILAN DE COMPÉTENCES</Typography>
                    <Typography color="text.secondary" textAlign="center">
                        Dans le cadre de mon diplôme de B.U.T. 3, j’ai établi un bilan de compétences. Il est disponible ci-dessous.
                    </Typography>
                    <Button
                        className="competencyToggle"
                        variant="outlined"
                        onClick={() => setShowBilan((visible) => !visible)}
                        aria-expanded={showBilan}
                        aria-controls="competency-bilan-content"
                        endIcon={<ArrowDownward className={showBilan ? "competencyArrow isOpen" : "competencyArrow"} />}
                    >
                        {showBilan ? "Masquer le bilan" : "Afficher le bilan"}
                    </Button>
                </div>
                <Collapse in={showBilan} timeout="auto" unmountOnExit>
                    <div id="competency-bilan-content" className="slider-container">
                        <Slider {...settings}>
                            <Stack direction="column" justifyContent="center" alignItems="center" spacing={2} paddingInline="2%">
                                <CompetencyRealiserTable />
                            </Stack>
                            <Stack direction="column" justifyContent="center" alignItems="center" spacing={2} paddingInline="2%">
                                <CompetencyOptimiserTable />
                            </Stack>
                            <Stack direction="column" justifyContent="center" alignItems="center" spacing={2} paddingInline="2%">
                                <CompetencyAdministrerTable />
                            </Stack>
                            <Stack direction="column" justifyContent="center" alignItems="center" spacing={2} paddingInline="2%">
                                <CompetencyGererTable />
                            </Stack>
                            <Stack direction="column" justifyContent="center" alignItems="center" spacing={2} paddingInline="2%">
                                <CompetencyConduireTable />
                            </Stack>
                            <Stack direction="column" justifyContent="center" alignItems="center" spacing={2} paddingInline="2%">
                                <CompetencyCollaborerTable />
                            </Stack>
                        </Slider>
                    </div>
                </Collapse>
            </ScrollReveal>
        </section>
    )
}

export default CompetencyTables;
