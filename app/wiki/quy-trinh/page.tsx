"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    Calendar,
    Droplets,
    Leaf,
    AlertTriangle,
    CheckSquare,
    Sparkles,
    TreeDeciduous,
    Apple,
    ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { durianLifecycle, getDiseaseById } from "@/src/data/wiki";
import type { GrowthStage } from "@/src/types/wiki";

const waterLevelColors = {
    Low: "text-amber-600",
    Medium: "text-blue-500",
    High: "text-blue-600",
    VeryHigh: "text-blue-700",
    Restricted: "text-red-500",
};

const waterLevelLabels = {
    Low: "Ít",
    Medium: "Vừa",
    High: "Nhiều",
    VeryHigh: "Rất nhiều",
    Restricted: "Xiết nước",
};

const fadeInLeft = {
    initial: { opacity: 0, x: -30 },
    animate: { opacity: 1, x: 0 },
};

const fadeInRight = {
    initial: { opacity: 0, x: 30 },
    animate: { opacity: 1, x: 0 },
};

export default function LifecycleTimelinePage() {
    const [showEstablishment, setShowEstablishment] = useState(false);

    // Filter stages based on toggle
    const displayedStages = showEstablishment
        ? durianLifecycle.filter((s) => s.id === "establishment")
        : durianLifecycle.filter((s) => s.id !== "establishment");

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Organic Background */}
            <div className="fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/60 via-white to-amber-50/60" />
                <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl" />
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
                        <Badge className="mb-6 px-6 py-2 bg-white/80 backdrop-blur-md text-emerald-600 border border-emerald-200 shadow-lg rounded-full">
                            <Calendar className="w-4 h-4 mr-2" />
                            Quy trình chăm sóc
                        </Badge>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 font-serif">
                            Timeline{" "}
                            <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
                                Chăm sóc Sầu Riêng
                            </span>
                        </h1>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Quy trình chăm sóc chi tiết từng giai đoạn, từ kiến thiết đến thu hoạch.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Toggle Switch */}
            <div className="container px-4 mb-12">
                <motion.div
                    className="flex items-center justify-center gap-6 bg-white/80 backdrop-blur-xl rounded-full py-4 px-8 shadow-lg max-w-md mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className={`flex items-center gap-2 ${!showEstablishment ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                        <Apple className="h-5 w-5" />
                        <span>Kinh doanh</span>
                    </div>
                    <Switch
                        checked={showEstablishment}
                        onCheckedChange={setShowEstablishment}
                        className="data-[state=checked]:bg-emerald-500"
                    />
                    <div className={`flex items-center gap-2 ${showEstablishment ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                        <TreeDeciduous className="h-5 w-5" />
                        <span>Kiến thiết</span>
                    </div>
                </motion.div>
                <p className="text-center text-sm text-muted-foreground mt-3">
                    {showEstablishment
                        ? "Cây mới trồng (Năm 1-3)"
                        : "Cây đang cho trái (Năm 4+)"}
                </p>
            </div>

            {/* Timeline */}
            <div className="container px-4 pb-24">
                <div className="max-w-5xl mx-auto relative">
                    {/* Timeline Line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-200 via-emerald-400 to-amber-300 -translate-x-1/2 rounded-full" />

                    {displayedStages.map((stage, index) => (
                        <motion.div
                            key={stage.id}
                            className={`relative flex items-start gap-8 mb-16 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                                }`}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            {/* Left/Right Side - Stage Info */}
                            <motion.div
                                className={`w-1/2 ${index % 2 === 0 ? "text-right pr-12" : "text-left pl-12"}`}
                                variants={index % 2 === 0 ? fadeInLeft : fadeInRight}
                            >
                                <Badge className={`mb-3 ${index % 2 === 0 ? "ml-auto" : ""} bg-emerald-100 text-emerald-700 border-0`}>
                                    Giai đoạn {index + 1}
                                </Badge>
                                <h3 className="text-2xl font-bold text-foreground mb-2 font-serif">
                                    {stage.stageName}
                                </h3>
                                <div className="flex items-center gap-2 text-muted-foreground justify-end">
                                    {index % 2 !== 0 && <Calendar className="h-4 w-4" />}
                                    <span className="text-sm font-medium">{stage.duration}</span>
                                    {index % 2 === 0 && <Calendar className="h-4 w-4" />}
                                </div>
                            </motion.div>

                            {/* Center - Node */}
                            <div className="absolute left-1/2 -translate-x-1/2 z-10">
                                <motion.div
                                    className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-200"
                                    whileHover={{ scale: 1.1 }}
                                >
                                    <span className="text-white font-bold">{index + 1}</span>
                                </motion.div>
                            </div>

                            {/* Right/Left Side - Details Card */}
                            <motion.div
                                className={`w-1/2 ${index % 2 === 0 ? "pl-12" : "pr-12"}`}
                                variants={index % 2 === 0 ? fadeInRight : fadeInLeft}
                            >
                                <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-xl rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow">
                                    <CardContent className="p-6 space-y-5">
                                        {/* Description */}
                                        <p className="text-sm text-muted-foreground line-clamp-3">
                                            {stage.description.split("\n")[0]}
                                        </p>

                                        {/* Water & Fertilizer */}
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="flex items-start gap-2">
                                                <Droplets className={`h-5 w-5 ${waterLevelColors[stage.waterNeeds.level]} shrink-0 mt-0.5`} />
                                                <div>
                                                    <p className="text-xs text-muted-foreground">Tưới nước</p>
                                                    <p className={`text-sm font-medium ${waterLevelColors[stage.waterNeeds.level]}`}>
                                                        {waterLevelLabels[stage.waterNeeds.level]}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <Leaf className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                                                <div>
                                                    <p className="text-xs text-muted-foreground">Phân bón</p>
                                                    <p className="text-sm font-medium text-green-600">
                                                        {stage.fertilizerNeeds[0]?.name.split(" ")[0] || "N/A"}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Tasks Preview */}
                                        <div>
                                            <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                                                <CheckSquare className="h-3 w-3" /> Công việc chính
                                            </p>
                                            <div className="space-y-1">
                                                {stage.tasks.slice(0, 3).map((task) => (
                                                    <div key={task.id} className="flex items-center gap-2 text-sm">
                                                        <ChevronRight className="h-3 w-3 text-emerald-500" />
                                                        <span className="text-foreground line-clamp-1">{task.name}</span>
                                                    </div>
                                                ))}
                                                {stage.tasks.length > 3 && (
                                                    <p className="text-xs text-muted-foreground pl-5">
                                                        +{stage.tasks.length - 3} công việc khác
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Risks */}
                                        {stage.commonRisks.length > 0 && (
                                            <div className="pt-4 border-t border-border/50">
                                                <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                                                    <AlertTriangle className="h-3 w-3 text-amber-500" /> Lưu ý bệnh hại
                                                </p>
                                                <div className="flex gap-2 flex-wrap">
                                                    {stage.commonRisks.map((risk) => {
                                                        const disease = getDiseaseById(risk.diseaseId);
                                                        return disease ? (
                                                            <Badge
                                                                key={risk.diseaseId}
                                                                variant="outline"
                                                                className={`text-xs ${risk.riskLevel === "High"
                                                                        ? "border-red-300 text-red-600 bg-red-50"
                                                                        : risk.riskLevel === "Medium"
                                                                            ? "border-amber-300 text-amber-600 bg-amber-50"
                                                                            : "border-gray-300"
                                                                    }`}
                                                            >
                                                                {disease.name.split(" ")[0]}
                                                            </Badge>
                                                        ) : null;
                                                    })}
                                                </div>
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </motion.div>
                    ))}

                    {/* End Node */}
                    <motion.div
                        className="relative flex justify-center"
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-200">
                            <Sparkles className="h-7 w-7 text-white" />
                        </div>
                    </motion.div>
                    <p className="text-center text-muted-foreground mt-4">
                        {showEstablishment ? "Kết thúc giai đoạn kiến thiết" : "Chu kỳ lặp lại hàng năm"}
                    </p>
                </div>
            </div>
        </div>
    );
}
