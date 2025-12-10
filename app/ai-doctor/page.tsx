"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Upload,
    Camera,
    AlertTriangle,
    CheckCircle2,
    Leaf,
    RefreshCw,
    Sparkles,
    Cpu,
    Database,
    Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { diseases } from "@/src/data/diseases";

type ScanState = "idle" | "scanning" | "result";

// Technical stats that appear during scanning
const scanStats = [
    { label: "Analyzing Chlorophyll levels", icon: Leaf },
    { label: "Detecting Fungal patterns", icon: Database },
    { label: "Scanning Leaf structure", icon: Cpu },
    { label: "Processing with AI Model", icon: Zap },
    { label: "Generating diagnosis", icon: Sparkles },
];

const buttonVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.02, transition: { type: "spring", stiffness: 400, damping: 10 } },
    tap: { scale: 0.98 }
};

export default function AIDoctorPage() {
    const [scanState, setScanState] = useState<ScanState>("idle");
    const [selectedDisease, setSelectedDisease] = useState(diseases[0]);
    const [isDragging, setIsDragging] = useState(false);
    const [currentStatIndex, setCurrentStatIndex] = useState(0);

    // Progress technical stats during scanning
    useEffect(() => {
        if (scanState === "scanning") {
            const interval = setInterval(() => {
                setCurrentStatIndex((prev) => {
                    if (prev < scanStats.length - 1) return prev + 1;
                    return prev;
                });
            }, 500);
            return () => clearInterval(interval);
        } else {
            setCurrentStatIndex(0);
        }
    }, [scanState]);

    const handleUpload = useCallback(() => {
        setScanState("scanning");

        // Simulate AI scanning for 3 seconds
        setTimeout(() => {
            const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];
            setSelectedDisease(randomDisease);
            setScanState("result");
        }, 3000);
    }, []);

    const handleReset = () => {
        setScanState("idle");
        setCurrentStatIndex(0);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        handleUpload();
    };

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Organic Background */}
            <div className="fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/80 via-white to-amber-50/60" />
                <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
            </div>

            {/* Header */}
            <section className="py-20">
                <div className="container px-4">
                    <motion.div
                        className="text-center max-w-3xl mx-auto"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Badge className="mb-6 px-6 py-2 bg-white/80 backdrop-blur-md text-secondary border border-secondary/20 shadow-lg rounded-full">
                            <Cpu className="w-4 h-4 mr-2" />
                            AI Plant Doctor
                        </Badge>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 font-serif">
                            Chẩn đoán bệnh cây{" "}
                            <span className="bg-gradient-to-r from-secondary to-emerald-600 bg-clip-text text-transparent">
                                thông minh
                            </span>
                        </h1>
                        <p className="text-xl text-muted-foreground leading-relaxed">
                            Tải lên hình ảnh lá hoặc trái sầu riêng bất thường, AI sẽ phân tích và
                            đưa ra phác đồ điều trị chi tiết trong vài giây.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Main Content */}
            <div className="container px-4 pb-32">
                <div className="max-w-4xl mx-auto">
                    <AnimatePresence mode="wait">
                        {/* Upload State */}
                        {scanState === "idle" && (
                            <motion.div
                                key="upload"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.4 }}
                            >
                                <div
                                    className={`relative rounded-3xl transition-all duration-500 ${isDragging ? "scale-[1.02]" : ""
                                        }`}
                                    onDragOver={handleDragOver}
                                    onDragLeave={handleDragLeave}
                                    onDrop={handleDrop}
                                >
                                    {/* Glow effect */}
                                    <div className={`absolute -inset-1 bg-gradient-to-r from-secondary/50 to-primary/50 rounded-3xl blur-xl transition-opacity duration-500 ${isDragging ? "opacity-100" : "opacity-0"}`} />

                                    <Card className={`relative border-2 border-dashed transition-all duration-300 bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl ${isDragging ? "border-secondary bg-secondary/5" : "border-border/50 hover:border-secondary/50"
                                        }`}>
                                        <CardContent className="p-16 text-center">
                                            {/* Upload icon with animation */}
                                            <motion.div
                                                className="w-28 h-28 rounded-3xl bg-gradient-to-br from-secondary/20 to-primary/10 flex items-center justify-center mx-auto mb-8 shadow-lg"
                                                animate={{ y: [0, -10, 0] }}
                                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                            >
                                                <Upload className="h-14 w-14 text-secondary" />
                                            </motion.div>

                                            <h3 className="text-2xl font-bold text-foreground mb-3 font-serif">
                                                Tải lên hình ảnh
                                            </h3>
                                            <p className="text-muted-foreground mb-8 text-lg">
                                                Kéo thả file vào đây hoặc click để chọn ảnh
                                            </p>

                                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                                <motion.div variants={buttonVariants} initial="initial" whileHover="hover" whileTap="tap">
                                                    <Button
                                                        onClick={handleUpload}
                                                        className="bg-gradient-to-r from-secondary to-emerald-600 hover:from-secondary/90 hover:to-emerald-600/90 text-white rounded-full px-8 py-6 text-lg shadow-xl shadow-secondary/25"
                                                    >
                                                        <Camera className="mr-2 h-5 w-5" /> Chọn ảnh từ máy
                                                    </Button>
                                                </motion.div>
                                                <motion.div variants={buttonVariants} initial="initial" whileHover="hover" whileTap="tap">
                                                    <Button
                                                        onClick={handleUpload}
                                                        variant="outline"
                                                        className="bg-white/70 backdrop-blur-md border-2 border-secondary/30 text-secondary hover:bg-secondary/10 rounded-full px-8 py-6 text-lg"
                                                    >
                                                        <Upload className="mr-2 h-5 w-5" /> Chụp ảnh mới
                                                    </Button>
                                                </motion.div>
                                            </div>

                                            <p className="text-sm text-muted-foreground mt-8">
                                                Hỗ trợ: JPG, PNG, WEBP (tối đa 10MB)
                                            </p>
                                        </CardContent>
                                    </Card>
                                </div>
                            </motion.div>
                        )}

                        {/* Scanning State - Medical Scan Experience */}
                        {scanState === "scanning" && (
                            <motion.div
                                key="scanning"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.4 }}
                            >
                                <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-xl rounded-3xl overflow-hidden">
                                    <CardContent className="p-0">
                                        <div className="grid md:grid-cols-2">
                                            {/* Left: Image with Radar Scan */}
                                            <div className="relative aspect-square bg-black/95 overflow-hidden">
                                                {/* Sample image */}
                                                <img
                                                    src="https://images.unsplash.com/photo-1588165171080-c89acfa5ee83?w=600&q=80&fit=crop"
                                                    alt="Scanning sample"
                                                    className="w-full h-full object-cover opacity-60"
                                                />

                                                {/* Grid overlay */}
                                                <div className="absolute inset-0" style={{
                                                    backgroundImage: `
                            linear-gradient(to right, rgba(34, 197, 94, 0.1) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(34, 197, 94, 0.1) 1px, transparent 1px)
                          `,
                                                    backgroundSize: '40px 40px'
                                                }} />

                                                {/* Radar scan line */}
                                                <motion.div
                                                    className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent shadow-[0_0_20px_5px_rgba(34,197,94,0.5)]"
                                                    animate={{ top: ["0%", "100%", "0%"] }}
                                                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                                />

                                                {/* Corner markers */}
                                                <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-green-400" />
                                                <div className="absolute top-4 right-4 w-12 h-12 border-r-2 border-t-2 border-green-400" />
                                                <div className="absolute bottom-4 left-4 w-12 h-12 border-l-2 border-b-2 border-green-400" />
                                                <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-green-400" />

                                                {/* Scanning badge */}
                                                <div className="absolute top-4 left-1/2 -translate-x-1/2">
                                                    <Badge className="bg-green-500/90 text-white border-0 px-4 py-1.5 animate-pulse">
                                                        ● SCANNING
                                                    </Badge>
                                                </div>

                                                {/* Detection points */}
                                                <motion.div
                                                    className="absolute top-1/3 left-1/4 w-4 h-4 rounded-full bg-amber-400"
                                                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                                                    transition={{ duration: 1.5, repeat: Infinity }}
                                                />
                                                <motion.div
                                                    className="absolute top-1/2 right-1/3 w-4 h-4 rounded-full bg-red-400"
                                                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                                                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                                                />
                                            </div>

                                            {/* Right: Technical Stats */}
                                            <div className="p-8 bg-gradient-to-br from-slate-900 to-slate-800 flex flex-col justify-center">
                                                <div className="mb-8">
                                                    <h3 className="text-2xl font-bold text-white mb-2 font-serif">
                                                        AI Analysis in Progress
                                                    </h3>
                                                    <p className="text-slate-400">
                                                        Processing image with neural network...
                                                    </p>
                                                </div>

                                                {/* Technical stats appearing one by one */}
                                                <div className="space-y-4">
                                                    {scanStats.map((stat, index) => {
                                                        const StatIcon = stat.icon;
                                                        const isActive = index <= currentStatIndex;
                                                        const isCurrent = index === currentStatIndex;

                                                        return (
                                                            <motion.div
                                                                key={stat.label}
                                                                className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${isActive
                                                                        ? "bg-green-500/10 border-green-500/30"
                                                                        : "bg-slate-800/50 border-slate-700"
                                                                    }`}
                                                                initial={{ opacity: 0, x: -20 }}
                                                                animate={{
                                                                    opacity: isActive ? 1 : 0.3,
                                                                    x: 0
                                                                }}
                                                                transition={{ delay: index * 0.1 }}
                                                            >
                                                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isActive ? "bg-green-500/20" : "bg-slate-700"
                                                                    }`}>
                                                                    <StatIcon className={`h-5 w-5 ${isActive ? "text-green-400" : "text-slate-500"}`} />
                                                                </div>
                                                                <span className={`flex-1 ${isActive ? "text-white" : "text-slate-500"}`}>
                                                                    {stat.label}
                                                                </span>
                                                                {isActive && (
                                                                    <motion.div
                                                                        initial={{ scale: 0 }}
                                                                        animate={{ scale: 1 }}
                                                                        className={isCurrent ? "" : ""}
                                                                    >
                                                                        {isCurrent ? (
                                                                            <div className="w-5 h-5 border-2 border-green-400 border-t-transparent rounded-full animate-spin" />
                                                                        ) : (
                                                                            <CheckCircle2 className="h-5 w-5 text-green-400" />
                                                                        )}
                                                                    </motion.div>
                                                                )}
                                                            </motion.div>
                                                        );
                                                    })}
                                                </div>

                                                {/* Progress bar */}
                                                <div className="mt-8">
                                                    <div className="flex justify-between text-sm text-slate-400 mb-2">
                                                        <span>Progress</span>
                                                        <span>{Math.round(((currentStatIndex + 1) / scanStats.length) * 100)}%</span>
                                                    </div>
                                                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                                        <motion.div
                                                            className="h-full bg-gradient-to-r from-green-400 to-emerald-500"
                                                            initial={{ width: "0%" }}
                                                            animate={{ width: `${((currentStatIndex + 1) / scanStats.length) * 100}%` }}
                                                            transition={{ duration: 0.5 }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )}

                        {/* Result State */}
                        {scanState === "result" && (
                            <motion.div
                                key="result"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.4 }}
                                className="space-y-6"
                            >
                                {/* Detection Alert */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                >
                                    <Card className="border-0 shadow-lg bg-gradient-to-r from-orange-500/10 to-red-500/10 backdrop-blur-xl rounded-2xl">
                                        <CardContent className="p-6 flex items-center gap-4">
                                            <motion.div
                                                className="w-14 h-14 rounded-2xl bg-orange-500/20 flex items-center justify-center shrink-0"
                                                animate={{ scale: [1, 1.1, 1] }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                            >
                                                <AlertTriangle className="h-7 w-7 text-orange-500" />
                                            </motion.div>
                                            <div>
                                                <h3 className="font-bold text-foreground text-lg">
                                                    Phát hiện dấu hiệu bệnh!
                                                </h3>
                                                <p className="text-muted-foreground">
                                                    AI đã nhận diện được vấn đề trên hình ảnh của bạn
                                                </p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>

                                {/* Disease Info Card */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-xl rounded-3xl overflow-hidden">
                                        <CardHeader className="bg-gradient-to-r from-secondary/10 to-primary/10 border-b border-border/50 p-8">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center shadow-lg">
                                                    <Leaf className="h-8 w-8 text-secondary" />
                                                </div>
                                                <div>
                                                    <Badge className="bg-red-500/20 text-red-600 border-0 mb-2">
                                                        Mức độ: Cần xử lý sớm
                                                    </Badge>
                                                    <CardTitle className="text-2xl text-foreground font-serif">
                                                        {selectedDisease.name}
                                                    </CardTitle>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="p-8 space-y-8">
                                            {/* Symptoms */}
                                            <div>
                                                <h4 className="font-bold text-foreground mb-4 flex items-center gap-2 text-lg">
                                                    <AlertTriangle className="h-5 w-5 text-orange-500" />
                                                    Triệu chứng nhận biết
                                                </h4>
                                                <ul className="space-y-3">
                                                    {selectedDisease.symptoms.map((symptom, idx) => (
                                                        <motion.li
                                                            key={idx}
                                                            className="flex items-start gap-3 text-muted-foreground"
                                                            initial={{ opacity: 0, x: -10 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            transition={{ delay: 0.3 + idx * 0.1 }}
                                                        >
                                                            <span className="w-2 h-2 rounded-full bg-orange-500 mt-2 shrink-0" />
                                                            {symptom}
                                                        </motion.li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {/* Solution */}
                                            <div>
                                                <h4 className="font-bold text-foreground mb-4 flex items-center gap-2 text-lg">
                                                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                                                    Phác đồ điều trị
                                                </h4>
                                                <div className="bg-gradient-to-br from-secondary/5 to-primary/5 rounded-2xl p-6 border border-secondary/10">
                                                    <div className="prose prose-sm max-w-none text-muted-foreground">
                                                        {selectedDisease.solution.split("\n").map((line, idx) => {
                                                            if (line.startsWith("**")) {
                                                                return (
                                                                    <p key={idx} className="font-bold text-foreground mt-4 first:mt-0">
                                                                        {line.replace(/\*\*/g, "")}
                                                                    </p>
                                                                );
                                                            }
                                                            if (line.startsWith("-")) {
                                                                return (
                                                                    <p key={idx} className="ml-4 text-sm">
                                                                        {line}
                                                                    </p>
                                                                );
                                                            }
                                                            if (line.trim()) {
                                                                return (
                                                                    <p key={idx} className="text-sm">
                                                                        {line}
                                                                    </p>
                                                                );
                                                            }
                                                            return null;
                                                        })}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* CTA */}
                                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                                <motion.div variants={buttonVariants} initial="initial" whileHover="hover" whileTap="tap" className="flex-1">
                                                    <Button
                                                        onClick={handleReset}
                                                        variant="outline"
                                                        className="w-full bg-white/70 backdrop-blur-md border-2 border-secondary/30 text-secondary hover:bg-secondary/10 rounded-full py-6"
                                                    >
                                                        <RefreshCw className="mr-2 h-5 w-5" /> Chẩn đoán mới
                                                    </Button>
                                                </motion.div>
                                                <motion.div variants={buttonVariants} initial="initial" whileHover="hover" whileTap="tap" className="flex-1">
                                                    <Button className="w-full bg-gradient-to-r from-secondary to-emerald-600 hover:from-secondary/90 hover:to-emerald-600/90 text-white rounded-full py-6 shadow-xl shadow-secondary/25">
                                                        Tư vấn chuyên gia
                                                    </Button>
                                                </motion.div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>

                                {/* Disclaimer */}
                                <motion.p
                                    className="text-sm text-muted-foreground text-center"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    ⚠️ Kết quả chẩn đoán mang tính tham khảo. Hãy liên hệ chuyên gia nông
                                    nghiệp để được tư vấn chi tiết hơn.
                                </motion.p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
