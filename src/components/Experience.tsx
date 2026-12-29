"use client";

import React from 'react'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'


const Experience = ({ data }) => {
  return (
    <section className="py-section-padding-mobile md:py-section-padding-desktop px-[5%] md:px-[6%] lg:px-[8%] w-full mx-auto" id="experience">
      <div className="grid md:grid-cols-12 gap-gutter">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="md:col-span-4"
        >
          <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase mb-4 block">Trajectory</span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-8">Technical Experience</h2>
          <p className="text-on-surface-variant font-body-md">My hands-on experience across IT, software development, and AI tools—building practical solutions for teams, organizations, and clients.</p>
        </motion.div>
        
        <div className="md:col-span-8 space-y-12">
          {(data || []).map((item, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 border-l border-outline-variant group"
            >
              <div className={`absolute -left-[6.5px] top-2 w-3 h-3 rounded-full ring-4 ring-background transition-colors duration-300 ${index === 0 ? 'bg-primary' : 'bg-outline-variant group-hover:bg-primary'}`}></div>
              <span className="font-label-caps text-label-caps text-on-surface-variant mb-2 block uppercase">{item.date}</span>
              <h3 className="font-headline-md text-headline-md text-on-surface flex flex-wrap items-center">
                <span>{item.role}</span>
                {item.connector === 'at' ? (
                  <span className="mx-2 text-on-surface-variant font-normal lowercase">at</span>
                ) : (
                  <span className="text-primary mx-2 font-bold">{item.connector || '|'}</span>
                )}
                <span>{item.company}</span>
              </h3>
              <div className="font-body-md text-on-surface-variant mt-4">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    p: ({ children }: any) => <p className="mb-2">{children}</p>,
                    ul: ({ children }: any) => <ul className="list-disc pl-5 mb-2">{children}</ul>,
                    li: ({ children }: any) => <li className="mb-1">{children}</li>,
                    a: ({ href, children }: any) => <a href={href} className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">{children}</a>,
                    strong: ({ children }: any) => <strong className="text-on-surface font-bold">{children}</strong>
                  }}
                >
                  {item.description}
                </ReactMarkdown>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
