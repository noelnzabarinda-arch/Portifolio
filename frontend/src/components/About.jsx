import { ArrowUpRight, MapPin, Palette, Code2 } from 'lucide-react'
import { motion } from 'framer-motion'
import ImageFrame from './ImageFrame.jsx'
import TextReveal from './TextReveal.jsx'
import { portfolio } from '../data/portfolio.js'

export default function About() {
	return (
		<section className="about-section section-pad" id="about">
			<div className="section-heading-row"><span className="mono-label">02 / A LITTLE CONTEXT</span><span className="section-rule" /></div>
			<div className="about-layout">
				<div className="about-title-block">
					<TextReveal as="h2" className="section-title">ABOUT<br /><span>ME</span></TextReveal>
					<div className="about-profile-panel">
						<div className="about-location"><MapPin size={14} aria-hidden="true" /><span>Kigali, Rwanda<br /><small>Available for remote work</small></span></div>
						<div className="about-focus"><span>Focus</span><strong>UX, code & learning</strong></div>
					</div>
				</div>
				<div className="about-content">
					<motion.div className="about-image-wrap" initial={{ clipPath: 'inset(12% 0 12% 0)', opacity: 0.5 }} whileInView={{ clipPath: 'inset(0% 0 0% 0)', opacity: 1 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}>
						<ImageFrame src="/images/profile.png" alt={`High-quality portrait of ${portfolio.name}`} className="about-image" />
						<div className="about-image-label"><span>PROFILE</span><strong>01</strong></div>
					</motion.div>
					<p className="about-copy">{portfolio.about}</p>
					<div className="about-feature-grid">
						<div><Palette size={17} aria-hidden="true" /><span>UX &<br />visual design</span></div>
						<div><Code2 size={17} aria-hidden="true" /><span>Frontend<br />development</span></div>
						<div><span className="about-feature-number">4+</span><span>Learning<br />experiences</span></div>
					</div>
					<a className="text-link" href="#contact">A LITTLE MORE ABOUT ME <ArrowUpRight size={15} aria-hidden="true" /></a>
				</div>
			</div>
		</section>
	)
}