"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Bug,
    Leaf,
    Apple,
    TreeDeciduous,
    AlertTriangle,
    CheckCircle2,
    X,
    Search,
    Filter,
    Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { durianDiseases } from "@/src/data/wiki";
import type { PestAndDisease, AffectedPart } from "@/src/types/wiki";

const affectedPartFilters: { id: AffectedPart | "all"; label: string; icon: React.ElementType }[] = [
    { id: "all", label: "Tất cả", icon: Sparkles },
    { id: "Leaf", label: "Lá", icon: Leaf },
    { id: "Bark", label: "Thân", icon: TreeDeciduous },
    { id: "Fruit", label: "Trái", icon: Apple },
    { id: "Root", label: "Rễ", icon: Bug },
];

const severityColors = {
    Low: "bg-green-100 text-green-700 border-green-200",
    Medium: "bg-amber-100 text-amber-700 border-amber-200",
    High: "bg-orange-100 text-orange-700 border-orange-200",
    Critical: "bg-red-100 text-red-700 border-red-200",
};

const typeColors = {
    Fungus: "bg-purple-100 text-purple-700",
    Insect: "bg-blue-100 text-blue-700",
    Bacteria: "bg-rose-100 text-rose-700",
    Physiological: "bg-gray-100 text-gray-700",
};

const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4 },
};

export default function DiseaseEncyclopediaPage() {
    const [selectedFilter, setSelectedFilter] = useState<AffectedPart | "all">("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedDisease, setSelectedDisease] = useState<PestAndDisease | null>(null);

    const filteredDiseases = durianDiseases.filter((disease) => {
        const matchesSearch =
            disease.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            disease.symptoms.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter =
            selectedFilter === "all" || disease.affectedParts.includes(selectedFilter);
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Organic Background */}
            <div className="fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-rose-50/60 via-white to-emerald-50/60" />
                <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-red-500/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl" />
            </div>

            {/* Header */}
            <section className="py-16">
                <div className="container px-4">
                    <motion.div
                        className="text-center max-w-3xl mx-auto"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Badge className="mb-6 px-6 py-2 bg-white/80 backdrop-blur-md text-rose-600 border border-rose-200 shadow-lg rounded-full">
                            <Bug className="w-4 h-4 mr-2" />
                            Bách khoa Sâu Bệnh
                        </Badge>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 font-serif">
                            Tra cứu{" "}
                            <span className="bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">
                                Sâu Bệnh Hại
                            </span>
                        </h1>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Nhận diện nhanh các bệnh thường gặp trên cây sầu riêng và phương pháp điều trị hiệu quả.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Filters */}
            <div className="container px-4 mb-10">
                <motion.div
                    className="flex flex-col md:flex-row gap-6 items-center justify-between"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    {/* Search */}
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                            placeholder="Tìm theo tên hoặc triệu chứng..."
                            className="pl-12 h-12 rounded-full border-0 bg-white/80 backdrop-blur-xl shadow-lg"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* Filter Buttons */}
                    <div className="flex gap-2 flex-wrap justify-center">
                        <Filter className="h-5 w-5 text-muted-foreground self-center mr-2" />
                        {affectedPartFilters.map((filter) => {
                            const Icon = filter.icon;
                            return (
                                <Button
                                    key={filter.id}
                                    variant={selectedFilter === filter.id ? "default" : "outline"}
                                    size="sm"
                                    className={`rounded-full ${selectedFilter === filter.id
                                            ? "bg-gradient-to-r from-rose-500 to-orange-500 text-white border-0"
                                            : "bg-white/70 hover:bg-rose-50"
                                        }`}
                                    onClick={() => setSelectedFilter(filter.id)}
                                >
                                    <Icon className="h-4 w-4 mr-1" />
                                    {filter.label}
                                </Button>
                            );
                        })}
                    </div>
                </motion.div>
            </div>

            {/* Masonry Grid */}
            <div className="container px-4 pb-24">
                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                    <AnimatePresence mode="popLayout">
                        {filteredDiseases.map((disease, index) => (
                            <motion.div
                                key={disease.id}
                                layout
                                variants={fadeInUp}
                                initial="initial"
                                animate="animate"
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ delay: index * 0.05 }}
                                className="break-inside-avoid"
                            >
                                <Card
                                    className="group cursor-pointer border-0 shadow-lg bg-white/80 backdrop-blur-xl rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300"
                                    onClick={() => setSelectedDisease(disease)}
                                >
                                    {/* Image */}
                                    <div className="aspect-video relative overflow-hidden">
                                        <img
                                            src={`https://images.unsplash.com/photo-1588165171080-c89acfa5ee83?w=600&q=80&fit=crop&sig=${disease.id}`}
                                            alt={disease.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                                        {/* Type Badge */}
                                        <Badge className={`absolute top-3 left-3 ${typeColors[disease.type]} border-0`}>
                                            {disease.typeVi}
                                        </Badge>

                                        {/* Severity Badge */}
                                        <Badge className={`absolute top-3 right-3 ${severityColors[disease.severity]} border`}>
                                            {disease.severity === "Critical" ? "Nguy hiểm" :
                                                disease.severity === "High" ? "Cao" :
                                                    disease.severity === "Medium" ? "Trung bình" : "Thấp"}
                                        </Badge>
                                    </div>

                                    <CardContent className="p-5">
                                        <h3 className="text-lg font-bold text-foreground mb-2 font-serif group-hover:text-rose-600 transition-colors">
                                            {disease.name}
                                        </h3>
                                        {disease.scientificName && (
                                            <p className="text-sm text-muted-foreground italic mb-3">
                                                {disease.scientificName}
                                            </p>
                                        )}

                                        {/* Affected Parts */}
                                        <div className="flex gap-1 flex-wrap mb-3">
                                            {disease.affectedParts.map((part) => (
                                                <Badge key={part} variant="outline" className="text-xs">
                                                    {part === "Leaf" ? "Lá" :
                                                        part === "Root" ? "Rễ" :
                                                            part === "Bark" ? "Thân" :
                                                                part === "Fruit" ? "Trái" :
                                                                    part === "Flower" ? "Hoa" : "Cành"}
                                                </Badge>
                                            ))}
                                        </div>

                                        {/* Truncated Symptoms */}
                                        <p className="text-sm text-muted-foreground line-clamp-3">
                                            {disease.symptomsList?.[0] || disease.symptoms.split("\n")[0]}
                                        </p>

                                        <div className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between">
                                            <span className="text-xs text-muted-foreground">
                                                {disease.peakSeasons?.[0]}
                                            </span>
                                            <span className="text-sm text-rose-500 font-medium group-hover:underline">
                                                Xem chi tiết →
                                            </span>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {filteredDiseases.length === 0 && (
                    <motion.div
                        className="text-center py-20"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <Bug className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                        <p className="text-muted-foreground text-lg">
                            Không tìm thấy bệnh phù hợp với bộ lọc.
                        </p>
                    </motion.div>
                )}
            </div>

            {/* Disease Detail Dialog */}
            <Dialog open={!!selectedDisease} onOpenChange={() => setSelectedDisease(null)}>
                <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                    {selectedDisease && (
                        <>
                            <DialogHeader>
                                <div className="flex items-start gap-4">
                                    <div className={`w-14 h-14 rounded-xl ${typeColors[selectedDisease.type]} flex items-center justify-center shrink-0`}>
                                        <Bug className="h-7 w-7" />
                                    </div>
                                    <div>
                                        <DialogTitle className="text-2xl font-serif">
                                            {selectedDisease.name}
                                        </DialogTitle>
                                        {selectedDisease.scientificName && (
                                            <p className="text-muted-foreground italic mt-1">
                                                {selectedDisease.scientificName}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </DialogHeader>

                            <div className="space-y-6 mt-4">
                                {/* Badges */}
                                <div className="flex gap-2 flex-wrap">
                                    <Badge className={`${severityColors[selectedDisease.severity]} border`}>
                                        Mức độ: {selectedDisease.severity === "Critical" ? "Nguy hiểm" :
                                            selectedDisease.severity === "High" ? "Cao" :
                                                selectedDisease.severity === "Medium" ? "Trung bình" : "Thấp"}
                                    </Badge>
                                    <Badge className={`${typeColors[selectedDisease.type]} border-0`}>
                                        {selectedDisease.typeVi}
                                    </Badge>
                                    {selectedDisease.affectedParts.map((part) => (
                                        <Badge key={part} variant="outline">
                                            {part === "Leaf" ? "🍃 Lá" :
                                                part === "Root" ? "🌱 Rễ" :
                                                    part === "Bark" ? "🪵 Thân" :
                                                        part === "Fruit" ? "🍈 Trái" :
                                                            part === "Flower" ? "🌸 Hoa" : "🌿 Cành"}
                                        </Badge>
                                    ))}
                                </div>

                                {/* Symptoms */}
                                <div>
                                    <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                                        <AlertTriangle className="h-5 w-5 text-orange-500" />
                                        Triệu chứng nhận biết
                                    </h4>
                                    {selectedDisease.symptomsList ? (
                                        <ul className="space-y-2">
                                            {selectedDisease.symptomsList.map((symptom, idx) => (
                                                <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                                                    {symptom}
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="text-muted-foreground whitespace-pre-line">
                                            {selectedDisease.symptoms}
                                        </p>
                                    )}
                                </div>

                                {/* Prevention */}
                                <div>
                                    <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                                        <CheckCircle2 className="h-5 w-5 text-blue-500" />
                                        Biện pháp phòng ngừa
                                    </h4>
                                    <div className="bg-blue-50 rounded-xl p-4 text-sm text-muted-foreground whitespace-pre-line">
                                        {selectedDisease.prevention}
                                    </div>
                                </div>

                                {/* Treatment */}
                                <div>
                                    <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                                        Phác đồ điều trị
                                    </h4>

                                    {selectedDisease.treatment.activeIngredients && (
                                        <div className="mb-4">
                                            <p className="text-sm font-medium text-foreground mb-2">Hoạt chất khuyến cáo:</p>
                                            <div className="flex gap-2 flex-wrap">
                                                {selectedDisease.treatment.activeIngredients.map((ingredient, idx) => (
                                                    <Badge key={idx} className="bg-green-100 text-green-700 border-0">
                                                        {ingredient}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    <div className="bg-green-50 rounded-xl p-4 text-sm text-muted-foreground whitespace-pre-line">
                                        {selectedDisease.treatment.applicationMethod}
                                    </div>

                                    {selectedDisease.treatment.frequency && (
                                        <p className="mt-2 text-sm text-muted-foreground">
                                            <strong>Tần suất:</strong> {selectedDisease.treatment.frequency}
                                        </p>
                                    )}
                                </div>

                                {/* Peak Seasons */}
                                {selectedDisease.peakSeasons && (
                                    <div className="bg-amber-50 rounded-xl p-4">
                                        <p className="text-sm font-medium text-amber-700">
                                            ⚠️ Thời điểm bùng phát: {selectedDisease.peakSeasons.join(", ")}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
