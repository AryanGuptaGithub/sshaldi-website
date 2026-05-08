'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ChefHat,
    Clock,
    Users,
    Heart,
    Share2,
    Printer,
    X,
    ArrowRight,
} from 'lucide-react';

const recipes = [
    {
        id: 1,
        title: 'Golden Turmeric Latte',
        image: '/Golden Turmeric Latte.png',
        time: '5 mins',
        difficulty: 'Easy',
        serves: '1',
        category: 'Drinks',
        description: 'A warm, comforting drink packed with anti-inflammatory benefits.',
        ingredients: [
            '1 cup milk (dairy or plant-based)',
            '1 tsp Shuddha Soneri Haldi powder',
            '1/2 tsp cinnamon',
            '1/4 tsp ginger powder',
            'Pinch of black pepper',
            '1 tsp honey or maple syrup',
        ],
        instructions: [
            'Heat milk in a saucepan over medium heat',
            'Whisk in turmeric, cinnamon, ginger, and black pepper',
            'Bring to a gentle simmer, stirring frequently',
            'Remove from heat and add sweetener',
            'Pour into a mug and enjoy warm',
        ],
    },
    {
        id: 2,
        title: 'Turmeric Rice',
        image: '/Turmeric Rice.png',
        time: '25 mins',
        difficulty: 'Easy',
        serves: '4',
        category: 'Main Course',
        description: 'Fragrant, golden rice that pairs perfectly with any curry.',
        ingredients: [
            '2 cups basmati rice',
            '1 tbsp Shuddha Soneri Haldi powder',
            '3 cups water',
            '2 tbsp ghee or oil',
            '1 tsp cumin seeds',
            'Salt to taste',
        ],
        instructions: [
            'Rinse rice until water runs clear',
            'Heat ghee in a pot and add cumin seeds',
            'Add rice and turmeric, stir for 2 minutes',
            'Add water and salt, bring to boil',
            'Cover and simmer for 15-20 minutes until cooked',
        ],
    },
    {
        id: 3,
        title: 'Turmeric Chickpea Curry',
        image: '/Turmeric Chickpea Curry.png',
        time: '30 mins',
        difficulty: 'Easy',
        serves: '3',
        category: 'Main Course',
        description: 'A creamy, protein-rich chickpea curry infused with Shuddha Soneri Haldi.',
        ingredients: [
            '1 tbsp oil or ghee',
            '1 onion, finely chopped',
            '2 tomatoes, finely chopped',
            '1 tbsp Shuddha Soneri Haldi powder',
            '1 tsp cumin seeds',
            '1 tsp ginger-garlic paste',
            '1 cup boiled chickpeas',
            '1/2 cup coconut milk or water',
            'Salt to taste',
            'Fresh coriander for garnish',
        ],
        instructions: [
            'Heat oil in a pan and add cumin seeds',
            'Add onions and sauté until golden',
            'Mix in tomatoes, ginger-garlic paste, and turmeric',
            'Cook until tomatoes soften',
            'Add chickpeas and mix well',
            'Pour coconut milk or water and simmer for 10 minutes',
            'Season with salt and garnish with coriander',
        ],
    },

];

export default function RecipesPage() {
    const [selectedRecipe, setSelectedRecipe] = useState(null);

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
                        <source src="/recipes.mp4" type="video/mp4" />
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
                        <ChefHat className="w-4 h-4 text-amber-300" />
                        <span className="tracking-wider uppercase">Culinary Excellence</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
                    >
                        The Art of{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-yellow-500">
                            Turmeric
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl text-stone-200 max-w-2xl mx-auto font-light leading-relaxed"
                    >
                        Elevate your daily rituals with our curated collection of healthy,
                        delicious, and golden recipes.
                    </motion.p>
                </div>
            </section>

            {/* Recipes Grid */}
            <div className="max-w-7xl mx-auto px-4 py-20">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {recipes.map((recipe, index) => (
                        <motion.div
                            key={recipe.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08, duration: 0.6 }}
                            whileHover={{ y: -8 }}
                            className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border border-stone-100"
                            onClick={() => setSelectedRecipe(recipe)}
                        >
                            <div className="relative h-64 overflow-hidden">
                                <div className="relative w-full h-full">
                                    <Image
                                        src={recipe.image}
                                        alt={recipe.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        priority={index === 0}
                                    />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-amber-800">
                                    {recipe.category}
                                </div>
                            </div>

                            <div className="p-8">
                                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors">
                                    {recipe.title}
                                </h3>
                                <p className="text-gray-600 mb-6 line-clamp-2 font-light">
                                    {recipe.description}
                                </p>

                                <div className="flex items-center justify-between text-sm text-gray-500 pt-6 border-t border-stone-100">
                                    <div className="flex items-center gap-1.5">
                                        <Clock className="w-4 h-4 text-amber-500" />
                                        <span>{recipe.time}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Users className="w-4 h-4 text-amber-500" />
                                        <span>{recipe.serves}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <ChefHat className="w-4 h-4 text-amber-500" />
                                        <span>{recipe.difficulty}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Videos block below grid */}
                <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mt-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="group relative rounded-[2rem] overflow-hidden shadow-xl aspect-video bg-black"
                    >
                        <video
                            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                            controls
                            poster="/Thumbnail1.png"
                        >
                            <source src="/RecipeVid1.mp4" type="video/mp4" />
                        </video>
                        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 p-8 text-white pointer-events-none">
                            <h3 className="text-2xl font-bold mb-2">Culinary Magic</h3>
                            <p className="text-amber-200 font-light">Enhancing flavors & colors</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="group relative rounded-[2rem] overflow-hidden shadow-xl aspect-video bg-black"
                    >
                        <video
                            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                            controls
                            poster="/Thumbnail2.png"
                        >
                            <source src="/RecipeVid2.mp4" type="video/mp4" />
                        </video>
                        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 p-8 text-white pointer-events-none">

                            <h3 className="text-2xl font-bold mb-2">The Perfect Shuddha Soneri Haldi Milk</h3>
                            <p className="text-amber-200 font-light">Traditional preparation method</p>
                        </div>
                    </motion.div>
                </div>
            </div>

            <AnimatePresence>
                {selectedRecipe && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 md:p-8"
                        onClick={() => setSelectedRecipe(null)}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-white rounded-[2rem] max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col md:flex-row relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedRecipe(null)}
                                className="absolute top-4 right-4 z-10 bg-black/20 hover:bg-black/40 text-white w-10 h-10 rounded-full backdrop-blur-md flex items-center justify-center transition-all"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            {/* Image Side */}
                            <div className="w-full md:w-2/5 relative h-64 md:h-auto">
                                <div className="relative w-full h-full">
                                    <Image
                                        src={selectedRecipe.image}
                                        alt={selectedRecipe.title}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden" />
                                <div className="absolute bottom-6 left-6 text-white md:hidden">
                                    <h2 className="text-3xl font-bold">{selectedRecipe.title}</h2>
                                </div>
                            </div>

                            {/* Content Side */}
                            <div className="w-full md:w-3/5 overflow-y-auto p-8 md:p-12 bg-stone-50">
                                <div className="hidden md:block mb-8">
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold uppercase tracking-wider">
                                            {selectedRecipe.category}
                                        </span>
                                        <div className="flex gap-2 ml-auto">
                                            <button className="p-2 hover:bg-stone-200 rounded-full transition-colors text-stone-500">
                                                <Heart className="w-5 h-5" />
                                            </button>
                                            <button className="p-2 hover:bg-stone-200 rounded-full transition-colors text-stone-500">
                                                <Share2 className="w-5 h-5" />
                                            </button>
                                            <button className="p-2 hover:bg-stone-200 rounded-full transition-colors text-stone-500">
                                                <Printer className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                    <h2 className="text-4xl font-bold text-gray-900 mb-4">{selectedRecipe.title}</h2>
                                    <p className="text-gray-600 text-lg font-light leading-relaxed">{selectedRecipe.description}</p>
                                </div>

                                <div className="grid grid-cols-3 gap-4 mb-8 p-6 bg-white rounded-2xl shadow-sm border border-stone-100">
                                    <div className="text-center border-r border-stone-100">
                                        <div className="flex flex-col items-center gap-1">
                                            <Clock className="w-5 h-5 text-amber-500" />
                                            <span className="text-xs text-gray-400 uppercase tracking-wider font-bold">Time</span>
                                            <span className="font-semibold text-gray-900">{selectedRecipe.time}</span>
                                        </div>
                                    </div>
                                    <div className="text-center border-r border-stone-100">
                                        <div className="flex flex-col items-center gap-1">
                                            <Users className="w-5 h-5 text-amber-500" />
                                            <span className="text-xs text-gray-400 uppercase tracking-wider font-bold">Serves</span>
                                            <span className="font-semibold text-gray-900">{selectedRecipe.serves}</span>
                                        </div>
                                    </div>
                                    <div className="text-center">
                                        <div className="flex flex-col items-center gap-1">
                                            <ChefHat className="w-5 h-5 text-amber-500" />
                                            <span className="text-xs text-gray-400 uppercase tracking-wider font-bold">Level</span>
                                            <span className="font-semibold text-gray-900">{selectedRecipe.difficulty}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-8">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                            <span className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 text-sm">1</span>
                                            Ingredients
                                        </h3>
                                        <ul className="space-y-3 pl-4">
                                            {selectedRecipe.ingredients.map((ingredient, index) => (
                                                <li key={index} className="flex items-start gap-3 text-gray-700 group">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-amber-300 mt-2 group-hover:bg-amber-500 transition-colors" />
                                                    <span className="font-light">{ingredient}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                            <span className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 text-sm">2</span>
                                            Instructions
                                        </h3>
                                        <div className="space-y-6">
                                            {selectedRecipe.instructions.map((instruction, index) => (
                                                <div key={index} className="flex gap-4">
                                                    <span className="flex-shrink-0 w-6 h-6 rounded-full border border-stone-200 text-stone-400 flex items-center justify-center text-xs font-bold mt-0.5">
                                                        {index + 1}
                                                    </span>
                                                    <p className="text-gray-700 font-light leading-relaxed">{instruction}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* CTA Section */}
            <section className="py-24 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="relative rounded-[3rem] overflow-hidden bg-amber-950 text-white p-12 md:p-24 text-center">
                        <div className="absolute inset-0 opacity-30">
                            <Image
                                src="/Pro1.jpg"
                                alt="Background"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-amber-950 via-amber-900/80 to-transparent" />

                        <div className="relative z-10 max-w-3xl mx-auto">
                            <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
                                Start Your Shuddha Soneri Haldi Journey
                            </h2>
                            <p className="text-xl text-amber-100/80 mb-12 font-light">
                                Get the finest organic turmeric delivered to your doorstep and start creating these amazing recipes.
                            </p>
                            <Link href="/shop" >
                                <button className="px-12 py-5 bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all shadow-lg flex items-center gap-2 mx-auto cursor-pointer">
                                    Shop Shuddha Soneri Haldi
                                    <ArrowRight className="w-5 h-5" />
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
