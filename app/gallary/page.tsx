'use client'
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, X, ZoomIn, Share2, Download } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const GalleryPage = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedImage, setSelectedImage] = useState<any>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    const galleryItems = [
        { id: 1, category: 'Farm', image: '/Farm2.JPG', title: 'Organic Turmeric Fields', description: 'Our sustainably grown turmeric farms in rural India, bathed in golden sunlight.' },
        { id: 2, category: 'Farm', image: '/Farm1.JPG', title: 'Local Farmers', description: 'Supporting farming communities with fair trade practices and sustainable agriculture.' },
        // { id: 3, category: 'Farm', image: '/Farm3.JPG', title: 'Fresh Harvest', description: 'Hand-picked turmeric roots at peak freshness, rich in curcumin.' },
        // { id: 4, category: 'Farm', image: '/Farm4.JPG', title: 'Traditional Farming', description: 'Using time-honored agricultural methods passed down through generations.' },

        { id: 7, category: 'Product', image: '/Pro1.JPG', title: 'Premium Quality Haldi', description: 'Premium quality ground turmeric in our signature sustainable packaging.' },
        { id: 8, category: 'Product', image: '/Pro2.JPG', title: 'Premium Quality Haldi', description: 'The golden standard collection, verified for highest potency.' },
        // { id: 9, category: 'Product', image: '/Farm3.JPG', title: 'Gift Packaging', description: 'Beautifully packaged for gifting health and wellness to your loved ones.' },

        { id: 13, category: 'Process', image: '/Process1.JPG', title: 'Quality Processing', description: 'State-of-the-art processing facilities ensuring hygiene and purity.' },
        { id: 14, category: 'Process', image: '/Process2.JPG', title: 'Quality Control', description: 'Rigorous testing standards at every stage of production.' },

    ];

    const categories = ['All', 'Farm', 'Product', 'Process'];

    const filteredGallery = selectedCategory === 'All'
        ? galleryItems
        : galleryItems.filter(item => item.category === selectedCategory);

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
                        <source src="/gallary.mp4" type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-stone-50" />
                </div>

                <div className="relative z-10 text-center px-4 max-w-5xl mx-auto text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full text-sm font-medium mb-8 border border-white/20"
                    >
                        {/* <span className="text-amber-300">📸</span> */}
                        <span className="tracking-wider uppercase">Visual Journey</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
                    >
                        Our Golden <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-yellow-500">Legacy</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl text-stone-200 max-w-2xl mx-auto font-light leading-relaxed"
                    >
                        Witness the journey of Shuddha Soneri Haldi, from the sun-drenched fields of India to your daily wellness ritual.
                    </motion.p>
                </div>
            </section>

            {/* Category Filter */}
            <div className="sticky top-16 z-30 bg-stone-50/80 backdrop-blur-xl border-b border-stone-200/50 py-6">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex items-center justify-center gap-2 md:gap-4 flex-wrap">
                        {categories.map((category, idx) => (
                            <motion.button
                                key={category}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + idx * 0.1 }}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${selectedCategory === category
                                    ? 'bg-gray-900 text-white shadow-lg shadow-gray-900/20 scale-105'
                                    : 'bg-white text-gray-600 hover:bg-amber-50 hover:text-amber-700 border border-stone-200'
                                    }`}
                            >
                                {category}
                            </motion.button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Gallery Grid */}
            <div className="max-w-[1600px] mx-auto px-4 py-12 md:py-20">
                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
                >
                    <AnimatePresence>
                        {filteredGallery.map((item) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                                key={item.id}
                                className="group relative aspect-[4/5] rounded-3xl overflow-hidden cursor-pointer bg-stone-200"
                                onClick={() => setSelectedImage(item)}
                            >
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100">
                                    <span className="inline-block px-3 py-1 bg-amber-500/90 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-wider rounded-full mb-3">
                                        {item.category}
                                    </span>
                                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                    <p className="text-sm text-stone-300 line-clamp-2">{item.description}</p>
                                </div>

                                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-amber-600 transition-colors">
                                        <ZoomIn className="w-5 h-5" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {filteredGallery.length === 0 && (
                    <div className="text-center py-32">
                        <div className="text-6xl mb-6 opacity-20">📷</div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">No photos found</h3>
                        <p className="text-gray-500">Try selecting a different category</p>
                    </div>
                )}
            </div>

            {/* Image Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
                    >
                        <div
                            className="absolute inset-0 bg-black/95 backdrop-blur-xl"
                            onClick={() => setSelectedImage(null)}
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-6xl max-h-[90vh] bg-stone-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Image Section */}
                            <div className="relative w-full md:w-2/3 h-[50vh] md:h-auto bg-black">
                                <Image
                                    src={selectedImage.image}
                                    alt={selectedImage.title}
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>

                            {/* Content Section */}
                            <div className="w-full md:w-1/3 p-8 md:p-12 flex flex-col bg-white">
                                <div className="flex items-center justify-between mb-8">
                                    <span className="px-4 py-1.5 bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider rounded-full">
                                        {selectedImage.category}
                                    </span>
                                    <div className="flex gap-2">
                                        <button className="p-2 rounded-full hover:bg-stone-100 text-stone-500 transition-colors">
                                            <Share2 className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={() => setSelectedImage(null)}
                                            className="p-2 rounded-full hover:bg-stone-100 text-stone-500 transition-colors"
                                        >
                                            <X className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>

                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                                    {selectedImage.title}
                                </h2>
                                <p className="text-lg text-gray-600 leading-relaxed mb-8 flex-grow">
                                    {selectedImage.description}
                                </p>

                                <div className="pt-8 border-t border-stone-100">
                                    <button className="w-full py-4 bg-gray-900 text-white rounded-xl font-semibold hover:bg-amber-600 transition-colors flex items-center justify-center gap-2">
                                        <Download className="w-5 h-5" />
                                        Download High-Res
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* CTA Section */}
            <section className="py-24 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="relative rounded-[3rem] overflow-hidden bg-amber-900 text-white p-12 md:p-24 text-center">
                        <div className="absolute inset-0 opacity-20">
                            <Image
                                src="https://images.unsplash.com/photo-1599305445771-384c3243a9d2?q=80&w=1000&auto=format&fit=crop"
                                alt="Background"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/90 to-black/80" />

                        <div className="relative z-10 max-w-3xl mx-auto">
                            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">
                                Experience the Purity Yourself
                            </h2>
                            <p className="text-xl text-amber-100/80 mb-12 font-light">
                                Bring the golden goodness of Shuddha Soneri Haldi into your home today.
                            </p>
                            <Link href="/shop">
                                <button className="px-12 py-5 bg-white text-amber-900 rounded-full font-bold text-lg hover:bg-amber-50 transition-all hover:scale-105 shadow-2xl shadow-white/10 cursor-pointer">
                                    Shop Collection
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default GalleryPage;