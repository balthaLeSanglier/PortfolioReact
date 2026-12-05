import React from 'react';
import DownloadIcon from '@mui/icons-material/Download';
import { LiaLinkedin } from 'react-icons/lia';
import logo from '../assets/logo.jpg';
import '../styles/Portrait.css';
import ScrollReveal from './ScrollReaveal';

const Portrait: React.FC = () => (
    <section className="portrait" id="Portrait">
        <ScrollReveal>
            <div className="heroLayout">
                <div className="heroCopy">
                    <p className="heroEyebrow"><span /> Étudiant ingénieur · Télécommunications</p>
                    <h1 className="heroTitle">Balthazar<br /><em>Muhlstein</em><b>.</b></h1>
                    <p className="heroDescription">
                        Étudiant au département Télécommunications de l’INSA Lyon, je recherche actuellement un stage en développement.
                        <br />Découvrez mon parcours, mes compétences et les projets qui me motivent.
                    </p>
                    <div className="heroActions">
                        <a className="heroCvLink" href={`${process.env.PUBLIC_URL}/cv-balthazar-muhlstein.pdf`} download="CV-Balthazar-Muhlstein.pdf">
                            Télécharger mon CV <DownloadIcon aria-hidden="true" />
                        </a>
                        <a className="heroPrimaryLink" href="#Projects">Voir mes projets <span aria-hidden="true">↘</span></a>
                        <a className="heroLinkedIn" href="https://www.linkedin.com/in/balthazar-muhlstein-5a083a222/" target="_blank" rel="noreferrer">
                            <LiaLinkedin aria-hidden="true" /> LinkedIn <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                </div>

                <figure className="heroPortrait">
                    <div className="portraitImageFrame">
                        <img src={logo} alt="Portrait de Balthazar Muhlstein" />
                    </div>
                    <figcaption><span className="captionSignal" /> INSA Lyon <i /> Télécommunications</figcaption>
                </figure>
            </div>
        </ScrollReveal>
    </section>
);

export default Portrait;
