"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Star, Filter, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { products } from "@/src/data/products";

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
};

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const buttonVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.02, transition: { type: "spring", stiffness: 400, damping: 10 } },
    tap: { scale: 0.98 }
};

const imageHover = {
    rest: { y: 0, scale: 1 },
    hover: {
        y: -5,
        scale: 1.02,
        transition: { type: "spring", stiffness: 300, damping: 20 }
    }
};

// Durian-themed Unsplash images
const productImages = [
    "https://images.unsplash.com/photo-1588165171080-c89acfa5ee83?w=600&q=80&fit=crop",
    "https://images.unsplash.com/photo-1609952048180-7b35ea6b083b?w=600&q=80&fit=crop",
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&fit=crop",
    "https://images.unsplash.com/photo-1596097635121-14b63a7f114e?w=600&q=80&fit=crop",
    "https://images.unsplash.com/photo-1571680322279-a226e6a4cc2a?w=600&q=80&fit=crop",
];

const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
    }).format(price);
};

export default function ShopPage() {
    const handleAddToCart = (productName: string) => {
        toast.success(`Đã thêm "${productName}" vào giỏ hàng!`, {
            description: "Bạn có thể tiếp tục mua sắm hoặc thanh toán.",
            action: {
                label: "Xem giỏ hàng",
                onClick: () => console.log("View cart"),
            },
        });
    };

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Organic Background */}
            <div className="fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50/80 via-white to-emerald-50/60" />
                <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/3 left-1/4 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl" />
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
                        <Badge className="mb-6 px-6 py-2 bg-white/80 backdrop-blur-md text-primary border border-primary/20 shadow-lg rounded-full">
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            Shop Sầu Riêng
                        </Badge>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 font-serif">
                            Sầu Riêng{" "}
                            <span className="bg-gradient-to-r from-primary via-amber-500 to-primary bg-clip-text text-transparent">
                                Tươi & Chế Biến
                            </span>
                        </h1>
                        <p className="text-xl text-muted-foreground leading-relaxed">
                            Sản phẩm sầu riêng chất lượng cao, được tuyển chọn kỹ lưỡng từ những
                            vùng trồng uy tín nhất Việt Nam.
                        </p>

                        {/* Search Bar */}
                        <div className="relative max-w-xl mx-auto mt-10">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input
                                placeholder="Tìm kiếm sản phẩm..."
                                className="pl-14 h-14 rounded-full border-0 bg-white/80 backdrop-blur-xl shadow-xl text-lg"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Products Grid */}
            <div className="container px-4 pb-32">
                {/* Filter Bar */}
                <motion.div
                    className="flex items-center justify-between mb-12"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                >
                    <p className="text-muted-foreground text-lg">
                        Hiển thị{" "}
                        <span className="text-foreground font-semibold">{products.length}</span>{" "}
                        sản phẩm
                    </p>
                    <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                        <Button variant="outline" className="bg-white/70 backdrop-blur-md rounded-full px-6 border-border/50 shadow-lg">
                            <Filter className="mr-2 h-4 w-4" /> Lọc sản phẩm
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Products Grid */}
                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                >
                    {products.map((product, index) => (
                        <motion.div key={product.id} variants={fadeInUp}>
                            <motion.div
                                className="group relative"
                                variants={imageHover}
                                initial="rest"
                                whileHover="hover"
                            >
                                {/* Glow effect */}
                                <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />

                                {/* Card */}
                                <Card className="relative h-full overflow-hidden border-0 shadow-xl bg-white/80 backdrop-blur-xl rounded-3xl">
                                    <div className="aspect-square relative overflow-hidden">
                                        <img
                                            src={productImages[index % productImages.length]}
                                            alt={product.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        {/* Gradient overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                        {product.badge && (
                                            <Badge
                                                className={`absolute top-4 left-4 shadow-lg backdrop-blur-md border-0 px-3 py-1 ${product.badge === "Bán chạy" || product.badge === "Best Seller"
                                                        ? "bg-gradient-to-r from-red-500 to-orange-500 text-white"
                                                        : product.badge === "Cao cấp"
                                                            ? "bg-gradient-to-r from-amber-500 to-yellow-500 text-white"
                                                            : product.badge === "Mới"
                                                                ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white"
                                                                : "bg-white/90 text-secondary"
                                                    }`}
                                            >
                                                <Sparkles className="w-3 h-3 mr-1" />
                                                {product.badge}
                                            </Badge>
                                        )}

                                        {/* Quick Add Button - Appears on hover */}
                                        <motion.div
                                            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                            initial={false}
                                        >
                                            <motion.div
                                                initial={{ scale: 0.8, opacity: 0 }}
                                                whileInView={{ scale: 1, opacity: 1 }}
                                                transition={{ delay: 0.1 }}
                                            >
                                                <Button
                                                    onClick={() => handleAddToCart(product.name)}
                                                    className="bg-white/95 backdrop-blur-md text-foreground hover:bg-white rounded-full px-6 py-5 shadow-2xl font-semibold"
                                                >
                                                    <ShoppingCart className="mr-2 h-5 w-5" /> Thêm vào giỏ
                                                </Button>
                                            </motion.div>
                                        </motion.div>
                                    </div>

                                    <CardContent className="p-6">
                                        <h3 className="font-bold text-foreground text-lg mb-3 group-hover:text-primary transition-colors line-clamp-2 font-serif">
                                            {product.name}
                                        </h3>

                                        {/* Rating */}
                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="flex items-center gap-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200"}`}
                                                    />
                                                ))}
                                            </div>
                                            <span className="text-sm text-muted-foreground">
                                                ({product.reviews})
                                            </span>
                                        </div>

                                        {/* Price & CTA */}
                                        <div className="flex items-center justify-between pt-4 border-t border-border/50">
                                            <span className="text-xl font-bold bg-gradient-to-r from-primary to-amber-600 bg-clip-text text-transparent">
                                                {formatPrice(product.price)}
                                            </span>
                                            <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                                                <Button
                                                    size="sm"
                                                    onClick={() => handleAddToCart(product.name)}
                                                    className="bg-gradient-to-r from-primary to-amber-500 hover:from-primary/90 hover:to-amber-500/90 text-primary-foreground rounded-full shadow-lg shadow-primary/20"
                                                >
                                                    <ShoppingCart className="h-4 w-4" />
                                                </Button>
                                            </motion.div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Load More */}
                <motion.div
                    className="text-center mt-16"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                >
                    <motion.div variants={buttonVariants} initial="initial" whileHover="hover" whileTap="tap">
                        <Button
                            variant="outline"
                            size="lg"
                            className="bg-white/70 backdrop-blur-md border-2 border-primary/30 text-primary hover:bg-primary/10 rounded-full px-10 py-6 text-lg shadow-xl"
                        >
                            Xem thêm sản phẩm
                        </Button>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}
