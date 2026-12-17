import { Compass, PenTool, TestTube2, Code2 } from 'lucide-react'
import TextReveal from './TextReveal.jsx'

const steps = [
	{ number: '01', title: 'Discover', text: 'Understand the learner, the problem, and the outcome.', icon: Compass },
	{ number: '02', title: 'Shape', text: 'Turn insights into clear flows, content, and visual direction.', icon: PenTool },
	{ number: '03', title: 'Prototype', text: 'Test interactions early and refine with real feedback.', icon: TestTube2 },
	{ number: '04', title: 'Build', text: 'Create a responsive, accessible, and maintainable experience.', icon: Code2 },
]

export default function Process() {
	return (
		<section className="process-section section-pad" id="process" aria-labelledby="process-title">
			<div className="section-heading-row"><span className="mono-label">03 / HOW I WORK</span><span className="section-rule" /></div>
			<div className="process-heading">
				<TextReveal as="h2" className="section-title" id="process-title">FROM IDEA<br /><span>TO EXPERIENCE.</span></TextReveal>
				<p>A practical, iterative process focused on clarity, usability, and useful outcomes.</p>
			</div>
			<div className="process-grid">
				{steps.map(({ number, title, text, icon: Icon }) => (
					<article className="process-card" key={number}>
						<div className="process-card-top"><span>{number}</span><Icon size={20} strokeWidth={1.5} aria-hidden="true" /></div>
						<h3>{title}</h3>
						<p>{text}</p>
					</article>
				))}
			</div>
		</section>
	)
}
