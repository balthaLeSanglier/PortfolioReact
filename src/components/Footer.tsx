import { FaGitAlt, FaReact } from "react-icons/fa";
import { WebsiteCarbonBadge } from "react-websitecarbon-badge";
import "../styles/Footer.css";

const Footer: React.FC = () => (
    <footer className="siteFooter">
        <div className="footerInner">
            <a className="footerSignature" href="#Portrait">
                <svg className="footerSignal" viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M5 25h8l5-12 8 23 6-16 4 5h7" />
                    <circle cx="42" cy="25" r="3" />
                </svg>
                <span>
                    <strong>Balthazar Muhlstein</strong>
                    <small>Portfolio · INSA Lyon</small>
                </span>
            </a>

            <p className="footerMade">Fait avec <FaReact aria-hidden="true" /> React</p>

            <div className="footerLinks">
                <a className="footerGithub" target="_blank" rel="noreferrer" href="https://github.com/balthaLeSanglier/PortfolioReact">
                    <FaGitAlt aria-hidden="true" /> Code source <span aria-hidden="true">↗</span>
                </a>
                <div className="footerBadge">
                    <WebsiteCarbonBadge co2=" 0.27" lang="fr" percentage="70" />
                </div>
            </div>
        </div>
    </footer>
);

export default Footer;
