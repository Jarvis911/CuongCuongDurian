"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Calendar, DollarSign, Leaf, ShoppingCart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { varieties } from "@/src/data/varieties";

interface WikiDetailPageProps {
    params: Promise<{ slug: string }>;
}

const buttonVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.02, transition: { type: "spring", stiffness: 400, damping: 10 } },
    tap: { scale: 0.98 }
};

const imageHover = {
    rest: { y: 0, scale: 1 },
    hover: {
        y: -5,
        transition: { type: "spring", stiffness: 300, damping: 20 }
    }
};

export default function WikiDetailPage({ params }: WikiDetailPageProps) {
    const { slug } = use(params);
    const variety = varieties.find((v) => v.slug === slug);

    if (!variety) {
        notFound();
    }

    const relatedVarieties = varieties.filter((v) => v.id !== variety.id);

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Organic Background */}
            <div className="fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50/60 via-white to-emerald-50/60" />
                <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl" />
            </div>

            {/* Back Navigation */}
            <div className="bg-white/50 backdrop-blur-md border-b border-white/30">
                <div className="container px-4 py-4">
                    <motion.div variants={buttonVariants} initial="initial" whileHover="hover" whileTap="tap" className="inline-block">
                        <Button
                            asChild
                            variant="ghost"
                            className="text-muted-foreground hover:text-foreground rounded-full"
                        >
                            <Link href="/wiki">
                                <ArrowLeft className="mr-2 h-4 w-4" /> Quay lại Wiki
                            </Link>
                        </Button>
                    </motion.div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Left: Image Gallery */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="sticky top-24">
                            {/* Main Image */}
                            <motion.div
                                className="relative group"
                                variants={imageHover}
                                initial="rest"
                                whileHover="hover"
                            >
                                {/* Glow effect */}
                                <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500" />

                                <div className="relative aspect-4/3 rounded-3xl overflow-hidden shadow-2xl border border-white/40">
                                    <img
                                        src="https://images.unsplash.com/photo-1588165171080-c89acfa5ee83?w=800&q=80&fit=crop"
                                        alt={variety.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                                </div>
                            </motion.div>

                            {/* Thumbnail Gallery */}
                            <div className="grid grid-cols-3 gap-4 mt-6">
                                {[1, 2, 3].map((idx) => (
                                    <motion.div
                                        key={idx}
                                        className="aspect-square rounded-2xl overflow-hidden shadow-lg cursor-pointer border border-white/40 group"
                                        whileHover={{ y: -5, scale: 1.02 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    >
                                        <img
                                            src={`https://images.unsplash.com/photo-1588165171080-c89acfa5ee83?w=300&q=80&fit=crop&sig=${idx}`}
                                            alt={`${variety.name} - Ảnh ${idx}`}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <Badge className="mb-6 px-4 py-2 bg-white/80 backdrop-blur-md text-secondary border border-secondary/20 shadow-lg rounded-full">
                            <Sparkles className="w-4 h-4 mr-2" />
                            {variety.origin.includes("Việt Nam")
                                ? "🇻🇳 Giống Việt Nam"
                                : variety.origin.includes("Thái Lan")
                                    ? "🇹🇭 Giống Thái Lan"
                                    : "🇲🇾 Giống Malaysia"}
                        </Badge>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 font-serif leading-tight">
                            {variety.name}
                        </h1>

                        <p className="text-xl text-muted-foreground leading-relaxed mb-10">
                            {variety.description}
                        </p>

                        {/* Quick Info Cards */}
                        <div className="grid grid-cols-2 gap-4 mb-10">
                            <motion.div whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 300 }}>
                                <Card className="border-0 shadow-lg bg-white/70 backdrop-blur-xl rounded-2xl">
                                    <CardContent className="p-5 flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary/20 to-emerald-500/10 flex items-center justify-center">
                                            <MapPin className="h-6 w-6 text-secondary" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground">Xuất xứ</p>
                                            <p className="font-semibold text-foreground">
                                                {variety.origin.split("(")[0].trim()}
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>

                            <motion.div whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 300 }}>
                                <Card className="border-0 shadow-lg bg-white/70 backdrop-blur-xl rounded-2xl">
                                    <CardContent className="p-5 flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-amber-500/10 flex items-center justify-center">
                                            <DollarSign className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground">Giá tham khảo</p>
                                            <p className="font-semibold text-foreground">
                                                {variety.priceRange.split(" - ")[0]}
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </div>

                        {/* Taste Profile */}
                        <div className="mb-10">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary/20 to-emerald-500/10 flex items-center justify-center">
                                    <Leaf className="h-5 w-5 text-secondary" />
                                </div>
                                <h2 className="text-2xl font-bold text-foreground font-serif">Hương Vị</h2>
                            </div>
                            <Card className="border-0 shadow-lg bg-white/70 backdrop-blur-xl rounded-2xl">
                                <CardContent className="p-6">
                                    <p className="text-muted-foreground leading-relaxed text-lg">
                                        {variety.taste}
                                    </p>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Harvest Season */}
                        <div className="mb-10">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-amber-500/10 flex items-center justify-center">
                                    <Calendar className="h-5 w-5 text-primary" />
                                </div>
                                <h2 className="text-2xl font-bold text-foreground font-serif">Mùa Thu Hoạch</h2>
                            </div>
                            <Card className="border-0 shadow-lg bg-white/70 backdrop-blur-xl rounded-2xl">
                                <CardContent className="p-6">
                                    <p className="text-muted-foreground text-lg">{variety.harvestSeason}</p>
                                </CardContent>
                            </Card>
                        </div>

                        {/* CTA */}
                        <div className="flex gap-4">
                            <motion.div variants={buttonVariants} initial="initial" whileHover="hover" whileTap="tap" className="flex-1">
                                <Button
                                    asChild
                                    size="lg"
                                    className="w-full bg-gradient-to-r from-primary to-amber-500 hover:from-primary/90 hover:to-amber-500/90 text-primary-foreground rounded-full py-6 text-lg shadow-xl shadow-primary/25"
                                >
                                    <Link href="/shop">
                                        <ShoppingCart className="mr-2 h-5 w-5" /> Mua ngay tại Shop
                                    </Link>
                                </Button>
                            </motion.div>
                            <motion.div variants={buttonVariants} initial="initial" whileHover="hover" whileTap="tap" className="flex-1">
                                <Button
                                    asChild
                                    size="lg"
                                    variant="outline"
                                    className="w-full bg-white/70 backdrop-blur-md border-2 border-secondary/30 text-secondary hover:bg-secondary/10 rounded-full py-6 text-lg"
                                >
                                    <Link href="/ai-doctor">Hỏi AI Doctor</Link>
                                </Button>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                {/* Related Varieties */}
                <motion.section
                    className="mt-32"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground font-serif">
                            Giống Sầu Riêng{" "}
                            <span className="bg-gradient-to-r from-secondary to-emerald-600 bg-clip-text text-transparent">
                                Khác
                            </span>
                        </h2>
                        <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                            <Button asChild variant="ghost" className="text-secondary rounded-full">
                                <Link href="/wiki">Xem tất cả</Link>
                            </Button>
                        </motion.div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {relatedVarieties.map((v) => (
                            <motion.div
                                key={v.id}
                                className="group"
                                whileHover={{ y: -5 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            >
                                {/* Glow effect */}
                                <div className="absolute -inset-2 bg-gradient-to-r from-secondary/20 to-primary/20 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />

                                <Card className="relative overflow-hidden border-0 shadow-xl bg-white/80 backdrop-blur-xl rounded-3xl">
                                    <div className="flex">
                                        <div className="w-1/3 aspect-square overflow-hidden">
                                            <img
                                                src="https://images.unsplash.com/photo-1588165171080-c89acfa5ee83?w=400&q=80&fit=crop"
                                                alt={v.name}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                        </div>
                                        <CardContent className="flex-1 p-6 flex flex-col justify-center">
                                            <Badge className="self-start mb-3 bg-secondary/10 text-secondary border-0 text-xs">
                                                {v.origin.split("(")[0].trim()}
                                            </Badge>
                                            <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-secondary transition-colors font-serif">
                                                {v.name}
                                            </h3>
                                            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                                                {v.taste}
                                            </p>
                                            <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                                                <Button
                                                    asChild
                                                    size="sm"
                                                    variant="ghost"
                                                    className="self-start text-secondary p-0 h-auto"
                                                >
                                                    <Link href={`/wiki/${v.slug}`}>Xem chi tiết →</Link>
                                                </Button>
                                            </motion.div>
                                        </CardContent>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>
            </div>
        </div>
    );
}
