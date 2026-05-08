'use client'
import React from 'react';
import { motion } from 'motion/react';
import {
    History, Atom, Globe, ShieldCheck, Brain, Microscope,
    Sprout, Coffee, Sparkles, Palette, Zap, Flame,
    ArrowRight, Lightbulb, CheckCircle2
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const DidYouKnowPage = () => {
    const facts = [
        {
            icon: <History className="w-8 h-8" />,
            title: 'Ancient Healing Tradition',
            description: 'Turmeric has been used in Ayurvedic medicine for over 4,000 years, making it one of the oldest healing spices known to humanity.',
            color: 'bg-amber-100 text-amber-700',
            size: 'large'
        },
        {
            icon: <Atom className="w-8 h-8" />,
            title: 'Curcumin Power',
            description: 'The active compound curcumin makes up only 3-5% of turmeric, but it\'s responsible for most of its incredible health benefits.',
            color: 'bg-yellow-100 text-yellow-700',
            size: 'small'
        },
        {
            icon: <Globe className="w-8 h-8" />,
            title: 'India\'s Golden Treasure',
            description: 'India produces 80% of the world\'s turmeric supply and consumes 90% of its own production - a testament to its cultural importance.',
            color: 'bg-orange-100 text-orange-700',
            size: 'small'
        },
        {
            icon: <ShieldCheck className="w-8 h-8" />,
            title: 'Natural Anti-Inflammatory',
            description: 'Studies show that curcumin is as effective as some anti-inflammatory drugs, but without the side effects.',
            color: 'bg-green-100 text-green-700',
            size: 'medium'
        },
        {
            icon: <Brain className="w-8 h-8" />,
            title: 'Brain Health Booster',
            description: 'Turmeric can cross the blood-brain barrier and has shown potential in supporting cognitive function and memory.',
            color: 'bg-purple-100 text-purple-700',
            size: 'medium'
        },
        {
            icon: <Microscope className="w-8 h-8" />,
            title: 'Scientific Research',
            description: 'Over 3,000 scientific publications have been written about turmeric and curcumin in the last 25 years.',
            color: 'bg-blue-100 text-blue-700',
            size: 'small'
        },
        {
            icon: <Sprout className="w-8 h-8" />,
            title: 'Farm to Table',
            description: 'Our turmeric is ethically sourced directly from Indian farmers, ensuring premium quality and supporting local communities.',
            color: 'bg-emerald-100 text-emerald-700',
            size: 'large'
        },
        {
            icon: <Coffee className="w-8 h-8" />,
            title: 'Golden Milk Tradition',
            description: 'Haldi doodh (turmeric milk) has been a traditional Indian remedy for centuries, now gaining global popularity as "Golden Milk".',
            color: 'bg-amber-50 text-amber-600',
            size: 'small'
        },
        {
            icon: <Sparkles className="w-8 h-8" />,
            title: 'Sacred Spice',
            description: 'In Hindu weddings, turmeric paste is applied to the bride and groom as it\'s believed to bring good luck and ward off evil spirits.',
            color: 'bg-rose-100 text-rose-700',
            size: 'medium'
        },
        {
            icon: <Palette className="w-8 h-8" />,
            title: 'Natural Dye',
            description: 'Turmeric has been used as a natural yellow dye for fabrics, food, and cosmetics for thousands of years across Asia.',
            color: 'bg-indigo-100 text-indigo-700',
            size: 'small'
        },
        {
            icon: <Zap className="w-8 h-8" />,
            title: 'Post-Workout Recovery',
            description: 'Athletes use turmeric to reduce exercise-induced inflammation and muscle soreness, promoting faster recovery.',
            color: 'bg-red-100 text-red-700',
            size: 'small'
        },
        {
            icon: <Flame className="w-8 h-8" />,
            title: 'Heat Activation',
            description: 'Combining turmeric with black pepper increases curcumin absorption by up to 2000%, making it more effective in the body.',
            color: 'bg-orange-50 text-orange-600',
            size: 'medium'
        }
    ];

    return (
        <div className="min-h-screen bg-stone-50">
            {/* Hero Section */}
            <section className="relative h-[60vh] min-h-[500px] -mt-16 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="object-cover w-full h-full scale-105"
                    >
                        <source src="/did-you-know.mp4" type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-b from-amber-950/80 via-amber-900/60 to-stone-50" />
                </div>

                <div className="relative z-10 text-center px-4 max-w-5xl mx-auto text-white">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full text-sm font-medium mb-8 border border-white/20"
                    >
                        {/* <Lightbulb className="w-4 h-4 text-yellow-300" /> */}
                        <span className="tracking-wider uppercase">Enlightening Facts</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
                    >
                        The Science of <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-500">Shuddha Soneri Haldi</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl text-stone-200 max-w-2xl mx-auto font-light leading-relaxed"
                    >
                        Discover the amazing science, history, and benefits of nature's most powerful golden spice.
                    </motion.p>
                </div>
            </section>

            {/* Facts Grid */}
            <div className="max-w-7xl mx-auto px-4 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(200px,auto)]">
                    {facts.map((fact, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ y: -5 }}
                            className={`
                                group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 overflow-hidden flex flex-col
                                ${fact.size === 'large' ? 'md:col-span-2' : ''}
                                ${fact.size === 'medium' ? 'md:row-span-1' : ''}
                            `}
                        >
                            <div className={`
                                absolute top-0 right-0 w-32 h-32 rounded-bl-full opacity-10 transition-transform group-hover:scale-110
                                ${fact.color.split(' ')[0]}
                            `} />

                            {/* Card Header */}
                            <div className="mb-6 relative z-10">
                                <span className="inline-block text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber-500/70 border-b border-amber-100 pb-1">
                                    Did you know?
                                </span>
                            </div>

                            <div className="flex-grow relative z-10">
                                <div className={`
                                    inline-flex p-4 rounded-2xl mb-6 transition-transform group-hover:scale-110 duration-300
                                    ${fact.color}
                                `}>
                                    {fact.icon}
                                </div>

                                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-amber-600 transition-colors">
                                    {fact.title}
                                </h3>

                                <p className="text-gray-600 leading-relaxed text-lg font-light">
                                    {fact.description}
                                </p>
                            </div>

                            {/* Card Footer */}
                            <div className="mt-8 pt-6 border-t border-stone-100 flex items-center justify-between relative z-10">
                                <span className="text-sm font-medium text-stone-400 italic group-hover:text-amber-600/80 transition-colors flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    Now you know
                                </span>

                                <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                                    <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-amber-600">
                                        <ArrowRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* CTA Section */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="relative rounded-[3rem] overflow-hidden bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-2xl">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
                        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
                        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-black/10 rounded-full blur-3xl" />

                        <div className="relative z-10 p-12 md:p-24 text-center">
                            <h3 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                                Ready to Experience the Golden Benefits?
                            </h3>
                            <p className="text-xl text-amber-100 mb-10 max-w-2xl mx-auto font-light">
                                Join thousands who have made Shuddha Soneri Haldi part of their daily wellness routine.
                            </p>
                            <Link href="/shop" >
                                <button className="px-10 py-4 bg-white text-amber-600 rounded-full font-bold text-lg hover:bg-amber-50 transition-all hover:scale-105 shadow-xl flex items-center gap-2 mx-auto cursor-pointer">
                                    Shop Our Collection
                                    <ArrowRight className="w-5 h-5" />
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DidYouKnowPage;