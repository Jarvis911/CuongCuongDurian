"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
    Search,
    Package,
    Sparkles,
    Filter,
    Leaf,
    Bug,
    Beaker,
    AlertTriangle
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { agriculturalSupplies } from "@/src/data/wiki";
import type { AgriculturalSupply, SupplyCategory } from "@/src/types/wiki";

const categoryFilters: { id: SupplyCategory | "all"; label: string; icon: React.ElementType }[] = [
    { id: "all", label: "Tất cả", icon: Package },
    { id: "OrganicFertilizer", label: "Hữu cơ", icon: Leaf },
    { id: "InorganicFertilizer", label: "Vô cơ", icon: Beaker },
    { id: "Fungicide", label: "Trừ nấm", icon: Bug },
    { id: "Insecticide", label: "Trừ sâu", icon: Bug },
    { id: "Stimulant", label: "Kích thích", icon: Sparkles },
];

const toxicityBadgeStyles = {
    Safe: "bg-green-100 text-green-700 border-green-200",
    IV: "bg-blue-100 text-blue-700 border-blue-200",
    III: "bg-yellow-100 text-yellow-700 border-yellow-200",
    II: "bg-orange-100 text-orange-700 border-orange-200",
    I: "bg-red-100 text-red-700 border-red-200",
};

const toxicityLabels = {
    Safe: "An toàn",
    IV: "Ít độc",
    III: "Trung bình",
    II: "Độc",
    I: "Cực độc",
};

export default function SuppliesCatalogPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<SupplyCategory | "all">("all");

    const filteredSupplies = useMemo(() => {
        return agriculturalSupplies.filter((supply) => {
            // Search in name, brand, and active ingredients
            const searchLower = searchQuery.toLowerCase();
            const matchesSearch =
                supply.name.toLowerCase().includes(searchLower) ||
                (supply.brand?.toLowerCase().includes(searchLower) ?? false) ||
                supply.activeIngredients.some((ing) =>
                    ing.name.toLowerCase().includes(searchLower)
                );

            const matchesCategory =
                selectedCategory === "all" || supply.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory]);

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Organic Background */}
            <div className="fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/60 via-white to-green-50/60" />
                <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-green-500/5 rounded-full blur-3xl" />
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
                        <Badge className="mb-6 px-6 py-2 bg-white/80 backdrop-blur-md text-blue-600 border border-blue-200 shadow-lg rounded-full">
                            <Package className="w-4 h-4 mr-2" />
                            Danh mục Vật tư
                        </Badge>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 font-serif">
                            Vật tư &{" "}
                            <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                                Phân bón
                            </span>
                        </h1>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Tra cứu phân bón, thuốc BVTV và hoạt chất phù hợp cho cây sầu riêng.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Search & Filters */}
            <div className="container px-4 mb-8">
                <motion.div
                    className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl p-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="flex flex-col lg:flex-row gap-6">
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input
                                placeholder="Tìm theo tên, thương hiệu hoặc hoạt chất (VD: Paclobutrazol, Mancozeb)..."
                                className="pl-12 h-12 rounded-xl border-border/50"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        {/* Category Filters */}
                        <div className="flex gap-2 flex-wrap">
                            <Filter className="h-5 w-5 text-muted-foreground self-center mr-1" />
                            {categoryFilters.map((filter) => {
                                const Icon = filter.icon;
                                return (
                                    <Button
                                        key={filter.id}
                                        variant={selectedCategory === filter.id ? "default" : "outline"}
                                        size="sm"
                                        className={`rounded-full ${selectedCategory === filter.id
                                                ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0"
                                                : "bg-white hover:bg-blue-50"
                                            }`}
                                        onClick={() => setSelectedCategory(filter.id)}
                                    >
                                        <Icon className="h-4 w-4 mr-1" />
                                        {filter.label}
                                    </Button>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Data Table */}
            <div className="container px-4 pb-24">
                <motion.div
                    className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-gradient-to-r from-blue-50 to-cyan-50 hover:from-blue-50 hover:to-cyan-50">
                                <TableHead className="font-bold text-foreground">Tên sản phẩm</TableHead>
                                <TableHead className="font-bold text-foreground">Phân loại</TableHead>
                                <TableHead className="font-bold text-foreground">Hoạt chất chính</TableHead>
                                <TableHead className="font-bold text-foreground">Liều dùng</TableHead>
                                <TableHead className="font-bold text-foreground text-center">Độ an toàn</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredSupplies.map((supply, index) => (
                                <motion.tr
                                    key={supply.id}
                                    className="hover:bg-blue-50/50 transition-colors cursor-pointer group"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.05 * index }}
                                >
                                    <TableCell>
                                        <div>
                                            <p className="font-semibold text-foreground group-hover:text-blue-600 transition-colors">
                                                {supply.name}
                                            </p>
                                            {supply.brand && (
                                                <p className="text-xs text-muted-foreground mt-0.5">
                                                    {supply.brand}
                                                </p>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className="text-xs">
                                            {supply.categoryVi}
                                        </Badge>
                                        {supply.npkRatio && (
                                            <Badge className="ml-1 bg-green-100 text-green-700 border-0 text-xs">
                                                {supply.npkRatio}
                                            </Badge>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-wrap gap-1">
                                            {supply.activeIngredients.slice(0, 2).map((ing, idx) => (
                                                <span key={idx} className="text-sm text-muted-foreground">
                                                    {ing.name}
                                                    {ing.concentration && ` (${ing.concentration})`}
                                                    {idx < Math.min(supply.activeIngredients.length, 2) - 1 && ", "}
                                                </span>
                                            ))}
                                            {supply.activeIngredients.length > 2 && (
                                                <span className="text-xs text-muted-foreground">
                                                    +{supply.activeIngredients.length - 2}
                                                </span>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <p className="text-sm text-muted-foreground line-clamp-2">
                                            {supply.usage.dosage}
                                        </p>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <Badge
                                            className={`${toxicityBadgeStyles[supply.safety.toxicityLevel]} border font-medium`}
                                        >
                                            {supply.safety.toxicityLevel === "I" || supply.safety.toxicityLevel === "II" ? (
                                                <AlertTriangle className="h-3 w-3 mr-1" />
                                            ) : null}
                                            {toxicityLabels[supply.safety.toxicityLevel]}
                                        </Badge>
                                    </TableCell>
                                </motion.tr>
                            ))}
                        </TableBody>
                    </Table>

                    {filteredSupplies.length === 0 && (
                        <div className="text-center py-16">
                            <Package className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                            <p className="text-muted-foreground text-lg">
                                Không tìm thấy sản phẩm phù hợp.
                            </p>
                            <p className="text-sm text-muted-foreground mt-1">
                                Thử tìm với từ khóa khác hoặc xóa bộ lọc.
                            </p>
                        </div>
                    )}
                </motion.div>

                {/* Legend */}
                <motion.div
                    className="mt-6 flex flex-wrap gap-4 justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <p className="text-sm text-muted-foreground font-medium">Chú thích độ độc:</p>
                    {Object.entries(toxicityLabels).map(([key, label]) => (
                        <Badge
                            key={key}
                            className={`${toxicityBadgeStyles[key as keyof typeof toxicityBadgeStyles]} border text-xs`}
                        >
                            {label}
                        </Badge>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
