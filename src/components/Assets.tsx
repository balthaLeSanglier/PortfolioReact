import { ArrowDownward } from "@mui/icons-material";
import { Card, CardContent, Grid, IconButton, Stack, Typography, useMediaQuery } from "@mui/material";
import { Api, AutoAwesome, FactCheck, GraphicEq, Lan, Psychology, Search, Public, Terminal } from "@mui/icons-material";
import React from "react";
import { DiScrum } from "react-icons/di";
import { FaChartGantt, FaCloud, FaCode } from "react-icons/fa6";
import { RiTeamFill } from "react-icons/ri";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import "../styles/Assets.css";
import Asset from "./Asset";
import ScrollReveal from "./ScrollReaveal";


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

const Assets: React.FC = () => {

    const matches = useMediaQuery('(min-width:600px)');


    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: matches ? 3 : 1,
        slidesToScroll: 1,
        nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />
    };
    return (
        <section>
            <ScrollReveal>
                <span>
                    <Typography variant="h2">APTITUDES</Typography>
                </span>

                <div className="slider-container">
                    <Slider {...settings}>
                        <Stack direction={"column"} justifyContent={"center"} alignItems={"center"} spacing={2}>
                            <Asset title={"Travail d'équipe"} asset={<RiTeamFill size={100} />}></Asset>
                        </Stack>
                        <Stack direction={"column"} justifyContent={"center"} alignItems={"center"} spacing={2}>
                            <Asset title={"Gestion de Projet Informatique"} asset={<FaChartGantt size={100} />}></Asset>
                        </Stack>
                        <Stack direction={"column"} justifyContent={"center"} alignItems={"center"} spacing={2}>
                            <Asset title={"Analyse et résolution de problèmes"} asset={<Psychology sx={{ fontSize: 100 }} />}></Asset>
                        </Stack>
                        <Stack direction={"column"} justifyContent={"center"} alignItems={"center"} spacing={2}>
                            <Asset title={"Veille et recherche technique"} asset={<Search sx={{ fontSize: 100 }} />}></Asset>
                        </Stack>
                        <Stack direction={"column"} justifyContent={"center"} alignItems={"center"} spacing={2}>
                            <Asset title={"Adaptabilité interculturelle"} asset={<Public sx={{ fontSize: 100 }} />}></Asset>
                        </Stack>
                    </Slider>
                    <Stack direction={"row"} justifyContent={"center"} alignItems={"center"} spacing={2}>

                    </Stack>
                </div>

                <div className="developmentPractices">
                    <Typography className="developmentPracticeTitle" variant="h5">
                        Pratiques de développement
                    </Typography>
                    <div className="developmentPracticeList">
                        <div className="developmentPracticeItem">
                            <FaCloud aria-hidden="true" />
                            <Typography>Cloud computing</Typography>
                        </div>
                        <div className="developmentPracticeItem">
                            <DiScrum aria-hidden="true" />
                            <Typography>Méthode agile</Typography>
                        </div>
                        <div className="developmentPracticeItem">
                            <FaCode aria-hidden="true" />
                            <Typography>Qualité du code</Typography>
                        </div>
                        <div className="developmentPracticeItem">
                            <Api aria-hidden="true" />
                            <Typography>Intégration d'API</Typography>
                        </div>
                        <div className="developmentPracticeItem">
                            <FactCheck aria-hidden="true" />
                            <Typography>Tests et validation</Typography>
                        </div>
                        <div className="developmentPracticeItem">
                            <Terminal aria-hidden="true" />
                            <Typography>Git et travail collaboratif</Typography>
                        </div>
                        <div className="developmentPracticeItem">
                            <AutoAwesome aria-hidden="true" />
                            <Typography>Vibe coding</Typography>
                        </div>
                    </div>
                </div>

                <Typography variant="h4" textAlign="center" sx={{ mt: 5, mb: 1 }}>
                    Un profil aux multiples facettes
                </Typography>
                <Typography color="text.secondary" textAlign="center" sx={{ mb: 2 }}>
                    En parallèle du développement, ma formation d’ingénieur en télécommunications m’apporte des compétences en réseaux et en systèmes de communication.
                </Typography>
                <Grid container spacing={2} sx={{ mt: 2 }}>
                    <Grid item xs={12} sm={6}>
                        <Card sx={{ height: "100%", borderRadius: 3 }}>
                            <CardContent>
                                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                                    <Lan sx={{ color: "text.primary" }} fontSize="large" />
                                    <Typography variant="h5">Réseaux</Typography>
                                </Stack>
                                <Typography color="text.secondary">
                                    Architecture et protocoles réseau, avec une attention particulière au routage.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <Card sx={{ height: "100%", borderRadius: 3 }}>
                            <CardContent>
                                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                                    <GraphicEq sx={{ color: "text.primary" }} fontSize="large" />
                                    <Typography variant="h5">Systèmes de communication</Typography>
                                </Stack>
                                <Typography color="text.secondary">
                                    Analyse et traitement des signaux de télécommunications, étude de la modulation et des systèmes de transmission.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

            </ScrollReveal>
        </section>
    )
}

export default Assets;
