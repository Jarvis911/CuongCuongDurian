"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    Search,
    Sprout,
    Bug,
    CalendarDays,
    Package,
    ArrowRight,
    Sparkles,
    BookOpen,
    TrendingUp,
    Leaf
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { varieties } from "@/src/data/varieties";
import { durianDiseases } from "@/src/data/wiki";

const categoryCards = [
    {
        id: "varieties",
        title: "Các Giống Sầu Riêng",
        description: "Nhận biết Ri6, Monthong, Musang King và các giống phổ biến khác.",
        href: "/wiki#giong",
        icon: Sprout,
        color: "from-emerald-500 to-green-600",
        bgColor: "bg-emerald-50",
        iconColor: "text-emerald-600",
        borderColor: "border-emerald-200",
        count: varieties.length,
        countLabel: "giống",
    },
    {
        id: "diseases",
        title: "Sâu Bệnh & Cách Trị",
        description: "Tra cứu bệnh, rệp sáp, nấm và thuốc đặc trị hiệu quả.",
        href: "/wiki/benh",
        icon: Bug,
        color: "from-rose-500 to-orange-500",
        bgColor: "bg-rose-50",
        iconColor: "text-rose-600",
        borderColor: "border-rose-200",
        count: durianDiseases.length,
        countLabel: "bệnh hại",
    },
    {
        id: "lifecycle",
        title: "Quy Trình Canh Tác",
        description: "Lịch chăm sóc theo giai đoạn: Làm bông, Nuôi trái, Thu hoạch.",
        href: "/wiki/quy-trinh",
        icon: CalendarDays,
        color: "from-blue-500 to-cyan-500",
        bgColor: "bg-blue-50",
        iconColor: "text-blue-600",
        borderColor: "border-blue-200",
        count: 6,
        countLabel: "giai đoạn",
    },
    {
        id: "supplies",
        title: "Vật Tư & Thiết Bị",
        description: "Danh sách phân bón, thuốc BVTV và công cụ hỗ trợ canh tác.",
        href: "/wiki/vat-tu",
        icon: Package,
        color: "from-violet-500 to-purple-600",
        bgColor: "bg-violet-50",
        iconColor: "text-violet-600",
        borderColor: "border-violet-200",
        count: 12,
        countLabel: "sản phẩm",
    },
];

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

export default function WikiHubPage() {
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Organic Background */}
            <div className="fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50/60 via-white to-emerald-50/60" />
                <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl" />
            </div>

            {/* Hero / Search Header */}
            <section className="py-20 lg:py-28">
                <div className="container px-4">
                    <motion.div
                        className="text-center max-w-4xl mx-auto"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <Badge className="mb-6 px-6 py-2 bg-white/80 backdrop-blur-md text-secondary border border-secondary/20 shadow-lg rounded-full">
                            <BookOpen className="w-4 h-4 mr-2" />
                            Thư viện Kiến thức
                        </Badge>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 font-serif leading-tight">
                            Thư viện{" "}
                            <span className="bg-gradient-to-r from-primary via-amber-500 to-secondary bg-clip-text text-transparent">
                                Sầu Riêng
                            </span>
                        </h1>

                        <p className="text-xl text-muted-foreground leading-relaxed mb-12 max-w-2xl mx-auto">
                            Tổng hợp kiến thức từ chọn giống, chăm sóc đến phòng trừ sâu bệnh.
                            Mọi thứ bạn cần để trồng sầu riêng thành công.
                        </p>

                        {/* Large Search Bar */}
                        <motion.div
                            className="relative max-w-2xl mx-auto"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                        >
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-full blur-lg opacity-50" />
                            <div className="relative">
                                <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
                                <Input
                                    placeholder="Tìm kiếm giống, bệnh, thuốc, quy trình..."
                                    className="pl-16 pr-6 h-16 rounded-full border-0 bg-white/90 backdrop-blur-xl shadow-2xl text-lg focus-visible:ring-2 focus-visible:ring-primary/50"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </motion.div>

                        {/* Quick Stats */}
                        <motion.div
                            className="flex justify-center gap-8 mt-10"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            <div className="text-center">
                                <p className="text-3xl font-bold text-primary">{varieties.length}+</p>
                                <p className="text-sm text-muted-foreground">Giống sầu riêng</p>
                            </div>
                            <div className="w-px bg-border" />
                            <div className="text-center">
                                <p className="text-3xl font-bold text-secondary">{durianDiseases.length}+</p>
                                <p className="text-sm text-muted-foreground">Bệnh hại phổ biến</p>
                            </div>
                            <div className="w-px bg-border" />
                            <div className="text-center">
                                <p className="text-3xl font-bold text-blue-500">6</p>
                                <p className="text-sm text-muted-foreground">Giai đoạn chăm sóc</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Navigation Grid */}
            <section className="pb-24">
                <div className="container px-4">
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                    >
                        {categoryCards.map((card) => {
                            const Icon = card.icon;
                            return (
                                <motion.div key={card.id} variants={fadeInUp}>
                                    <Link href={card.href}>
                                        <motion.div
                                            whileHover={{ scale: 1.03, y: -5 }}
                                            whileTap={{ scale: 0.98 }}
                                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        >
                                            <Card className={`group relative h-full border-2 ${card.borderColor} bg-white/80 backdrop-blur-xl rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden`}>
                                                {/* Gradient overlay on hover */}
                                                <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

                                                <CardContent className="p-8 relative">
                                                    {/* Icon */}
                                                    <motion.div
                                                        className={`w-16 h-16 rounded-2xl ${card.bgColor} flex items-center justify-center mb-6 group-hover:shadow-lg transition-shadow`}
                                                        whileHover={{ rotate: [0, -5, 5, 0] }}
                                                        transition={{ duration: 0.5 }}
                                                    >
                                                        <Icon className={`h-8 w-8 ${card.iconColor}`} />
                                                    </motion.div>

                                                    {/* Title */}
                                                    <h3 className="text-xl font-bold text-foreground mb-3 font-serif group-hover:text-primary transition-colors">
                                                        {card.title}
                                                    </h3>

                                                    {/* Description */}
                                                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                                                        {card.description}
                                                    </p>

                                                    {/* Footer */}
                                                    <div className="flex items-center justify-between pt-4 border-t border-border/50">
                                                        <Badge variant="secondary" className={`${card.bgColor} ${card.iconColor} border-0`}>
                                                            {card.count} {card.countLabel}
                                                        </Badge>
                                                        <span className={`flex items-center text-sm font-medium ${card.iconColor} opacity-0 group-hover:opacity-100 transition-opacity`}>
                                                            Xem thêm <ArrowRight className="ml-1 h-4 w-4" />
                                                        </span>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        </motion.div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>

            {/* Featured Varieties Section */}
            <section className="pb-24" id="giong">
                <div className="container px-4">
                    <motion.div
                        className="flex items-center justify-between mb-10"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div>
                            <Badge className="mb-3 bg-emerald-100 text-emerald-700 border-0">
                                <Leaf className="w-3 h-3 mr-1" />
                                Các giống sầu riêng
                            </Badge>
                            <h2 className="text-3xl md:text-4xl font-bold text-foreground font-serif">
                                Giống Sầu Riêng{" "}
                                <span className="bg-gradient-to-r from-emerald-500 to-green-600 bg-clip-text text-transparent">
                                    Phổ Biến
                                </span>
                            </h2>
                        </div>
                        <Link
                            href="/wiki#giong"
                            className="hidden md:flex items-center text-emerald-600 font-medium hover:underline"
                        >
                            Xem tất cả <ArrowRight className="ml-1 h-4 w-4" />
                        </Link>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                    >
                        {varieties.map((variety, index) => (
                            <motion.div key={variety.id} variants={fadeInUp}>
                                <Link href={`/wiki/${variety.slug}`}>
                                    <motion.div
                                        whileHover={{ y: -5 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    >
                                        <Card className="group h-full border-0 shadow-lg bg-white/80 backdrop-blur-xl rounded-2xl overflow-hidden hover:shadow-xl transition-shadow">
                                            <div className="aspect-video relative overflow-hidden">
                                                <img
                                                    src={`https://images.unsplash.com/photo-1588165171080-c89acfa5ee83?w=600&q=80&fit=crop&sig=${index}`}
                                                    alt={variety.name}
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                                                <Badge className="absolute top-3 left-3 bg-white/90 text-emerald-700 border-0">
                                                    {variety.origin.split("(")[0].trim()}
                                                </Badge>
                                            </div>
                                            <CardContent className="p-5">
                                                <h3 className="text-lg font-bold text-foreground mb-2 font-serif group-hover:text-emerald-600 transition-colors">
                                                    {variety.name}
                                                </h3>
                                                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                                                    {variety.description}
                                                </p>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-primary font-semibold text-sm">
                                                        {variety.priceRange.split(" - ")[0]}
                                                    </span>
                                                    <span className="text-xs text-muted-foreground">
                                                        {variety.harvestSeason.split("(")[0].trim()}
                                                    </span>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Quick Access CTA */}
            <section className="pb-24">
                <div className="container px-4">
                    <motion.div
                        className="bg-gradient-to-r from-secondary via-emerald-600 to-teal-600 rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        {/* Background decorations */}
                        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

                        <div className="relative z-10">
                            <Sparkles className="h-12 w-12 text-white/80 mx-auto mb-6" />
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-serif">
                                Bạn cần hỗ trợ chẩn đoán bệnh?
                            </h2>
                            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
                                AI Doctor có thể nhận diện bệnh hại qua hình ảnh và đưa ra phác đồ điều trị ngay lập tức.
                            </p>
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <Link
                                    href="/ai-doctor"
                                    className="inline-flex items-center bg-white text-secondary font-semibold px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transition-shadow"
                                >
                                    <TrendingUp className="mr-2 h-5 w-5" />
                                    Thử AI Doctor ngay
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
