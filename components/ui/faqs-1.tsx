import React from 'react';
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@/components/ui/accordion';

export function FaqsSection() {
	return (
		<div className="mx-auto w-full max-w-3xl space-y-7 px-4">
			<div className="space-y-2">
				<h2 className="text-3xl font-bold md:text-4xl">Frequently Asked Questions</h2>
				<p className="text-muted-foreground max-w-2xl">
					Everything you need to know about AXIOM-1. Can't find the answer you're looking for? Reach out to our team in Cyberjaya.
				</p>
			</div>
			<Accordion
				type="single"
				collapsible
				className="bg-card dark:bg-card/50 w-full -space-y-px rounded-lg "
				defaultValue="item-1"
			>
				{questions.map((item) => (
					<AccordionItem
						value={item.id}
						key={item.id}
						className="relative border-x first:rounded-t-lg first:border-t last:rounded-b-lg last:border-b"
					>
						<AccordionTrigger className="px-4 py-4 text-[15px] leading-6 hover:no-underline">
							{item.title}
						</AccordionTrigger>
						<AccordionContent className="text-muted-foreground pb-4 px-4">
							{item.content}
						</AccordionContent>
					</AccordionItem>
				))}
			</Accordion>
			<p className="text-muted-foreground">
				Still have questions?{' '}
				<a href="#" className="text-primary hover:underline">
					Contact our team in Cyberjaya
				</a>
			</p>
		</div>
	);
}

const questions = [
	{
		id: 'item-1',
		title: 'What is AXIOM-1?',
		content:
			'AXIOM-1 is Malaysia\'s first commercially available humanoid robot, designed and manufactured in Cyberjaya, Selangor. Standing 1.7m tall and weighing 72kg, it is purpose-built for industrial applications including manufacturing, logistics, and high-risk environments.',
	},
	{
		id: 'item-2',
		title: 'Where is AXIOM-1 designed and built?',
		content:
			'AXIOM-1 is entirely designed and assembled at our facility in Cyberjaya, Selangor, Malaysia. We are proud to be the first homegrown humanoid robotics company in Southeast Asia, with a team of over 200 engineers across hardware, software, and AI.',
	},
	{
		id: 'item-3',
		title: 'What industries is AXIOM-1 suitable for?',
		content:
			'AXIOM-1 is deployed across manufacturing, logistics and warehousing, oil and gas, electronics assembly, and healthcare support. Its modular task programming allows it to be adapted for new verticals within days, not months.',
	},
	{
		id: 'item-4',
		title: 'How long does deployment take?',
		content:
			'Most clients are fully operational within 5–7 business days. Our Cyberjaya-based deployment team handles on-site installation, safety calibration, task programming, and staff orientation. Remote deployment support is also available for clients outside Klang Valley.',
	},
	{
		id: 'item-5',
		title: 'Is AXIOM-1 safe to operate alongside human workers?',
		content:
			'Yes. AXIOM-1 is ISO/TS 15066 compliant for collaborative human-robot operation and holds full DOSH Malaysia certification. Its 360° LiDAR and dual-camera vision system detects human presence and automatically reduces speed or halts within 80ms to prevent collision.',
	},
	{
		id: 'item-6',
		title: 'What are the key technical specifications?',
		content:
			'AXIOM-1 stands 1.72m, weighs 72kg, and has a maximum payload of 30kg. Battery life is 8 hours of continuous operation with fast-swap packs available for 24/7 shifts. It achieves 0.1mm positional accuracy, moves at up to 5km/h, and connects via 5G, Wi-Fi 6, and Bluetooth 5.2.',
	},
	{
		id: 'item-7',
		title: 'How do I get started with AXIOM-1?',
		content:
			'You can pre-order AXIOM-1 directly through this website or contact our sales team at sales@axiomrobotics.my. We offer a 30-day pilot programme for qualified enterprise clients — deploy two units in your facility at no cost before committing to a full fleet.',
	},
];
