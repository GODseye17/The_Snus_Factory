'use client';

import { motion } from 'framer-motion';
import { IconFlask, IconBuildingFactory2, IconPlaneTilt } from '@tabler/icons-react';

const capabilities = [
  {
    icon: IconFlask,
    title: 'R&D & Formulation',
    description: 'Our lab team creates custom flavor profiles and nicotine strengths (4mg - 50mg). We ensure molecular stability and rapid release technology.',
    color: 'text-lime-400',
    hoverBorder: 'hover:border-lime-400',
  },
  {
    icon: IconBuildingFactory2,
    title: 'Volume Production',
    description: 'High-speed automated lines capable of producing millions of cans per month. Consistent quality, perfect sealing, and premium canning.',
    color: 'text-cyan-400',
    hoverBorder: 'hover:border-cyan-400',
  },
  {
    icon: IconPlaneTilt,
    title: 'Global Logistics',
    description: 'We handle the headache of export. Shipping to EU, US, UK, and Asia. Compliant packaging and documentation provided.',
    color: 'text-purple-400',
    hoverBorder: 'hover:border-purple-400',
  },
];

export default function Capabilities() {
  return (
    <section className="py-24 bg-dark-950">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-display text-display-md mb-16 text-center"
        >
          Manufacturing Capabilities
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {capabilities.map((cap, index) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`border border-zinc-800 p-8 transition-colors duration-300 ${cap.hoverBorder} group`}
            >
              <cap.icon 
                size={48} 
                className={`${cap.color} mb-6 group-hover:scale-110 transition-transform duration-300`} 
              />
              <h3 className="font-display text-2xl mb-4">{cap.title}</h3>
              <p className="text-zinc-400 text-sm font-mono leading-relaxed">
                {cap.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}