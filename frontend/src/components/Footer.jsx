import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { portfolio } from '../data/portfolio.js'

export default function Footer() {
	return (
		<footer className="site-footer">
			<div className="footer-top">
				<a className="footer-brand" href="#home"><span>G</span><strong>{portfolio.name}</strong></a>
				<nav aria-label="Footer navigation">
					<a href="#about">About</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
				</nav>
				<a className="footer-email" href={`mailto:${portfolio.email}`}>{portfolio.email}<ArrowUpRight size={14} aria-hidden="true" /></a>
			</div>
			<div className="footer-bottom"><span className="footer-copyright">© {new Date().getFullYear()} {portfolio.name}</span><span>Kigali / Rwanda</span><a className="back-to-top" href="#home">BACK TO TOP <ArrowUp size={14} aria-hidden="true" /></a></div>
		</footer>
	)
}