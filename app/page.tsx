"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Stethoscope, BookOpen, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { services } from "@/src/data/services";
import { varieties } from "@/src/data/varieties";

const iconMap: { [key: string]: React.ElementType } = {
  Stethoscope,
  BookOpen,
  ShieldCheck,
};

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// Magnetic button hover effect
const buttonVariants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.02,
    transition: { type: "spring", stiffness: 400, damping: 10 }
  },
  tap: { scale: 0.98 }
};

// Image hover effect
const imageHover = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -8,
    scale: 1.03,
    transition: { type: "spring", stiffness: 300, damping: 20 }
  }
};

export default function HomePage() {
  return (
    <div className="flex flex-col overflow-hidden">
      {/* Organic Background Gradient */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50/80 via-white to-emerald-50/60" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-primary/30 to-amber-300/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-secondary/20 to-emerald-300/10 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <motion.div
          className="relative z-10 container px-4 text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Badge className="mb-8 px-6 py-2 bg-white/80 backdrop-blur-md text-primary border border-primary/20 shadow-lg rounded-full">
              <Sparkles className="w-4 h-4 mr-2" />
              Nền tảng số 1 về Sầu Riêng Việt Nam
            </Badge>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-8 leading-[1.1] font-serif"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Tinh hoa{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-primary via-amber-500 to-primary bg-clip-text text-transparent">
                Sầu Riêng
              </span>
              <motion.span
                className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-primary/40 to-secondary/40 rounded-full blur-sm"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              />
            </span>
            <br />
            <span className="text-secondary">Việt Nam</span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Khám phá thế giới sầu riêng với Wiki toàn diện, công nghệ AI chẩn bệnh
            thông minh, và marketplace chất lượng cao.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <motion.div variants={buttonVariants} initial="initial" whileHover="hover" whileTap="tap">
              <Button
                asChild
                size="lg"
                className="relative overflow-hidden bg-gradient-to-r from-primary to-amber-500 hover:from-primary/90 hover:to-amber-500/90 text-primary-foreground font-semibold px-10 py-6 text-lg rounded-full shadow-xl shadow-primary/25 group"
              >
                <Link href="/wiki">
                  <span className="relative z-10 flex items-center">
                    Tra cứu Wiki <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  {/* Shine effect */}
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                </Link>
              </Button>
            </motion.div>
            <motion.div variants={buttonVariants} initial="initial" whileHover="hover" whileTap="tap">
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white/70 backdrop-blur-md border-2 border-secondary/30 text-secondary hover:bg-secondary/10 font-semibold px-10 py-6 text-lg rounded-full shadow-lg"
              >
                <Link href="/ai-doctor">
                  <Stethoscope className="mr-2 h-5 w-5" /> Chẩn bệnh AI
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Bento Grid Features Section */}
      <section className="py-32 relative">
        <div className="container px-4">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-6 bg-secondary/10 text-secondary border-secondary/20 px-4 py-1.5">
              Công nghệ tiên tiến
            </Badge>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground font-serif mb-6">
              Tính năng{" "}
              <span className="bg-gradient-to-r from-secondary to-emerald-600 bg-clip-text text-transparent">
                nổi bật
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Ứng dụng AI và dữ liệu lớn để nâng cao năng suất và chất lượng sầu riêng
            </p>
          </motion.div>

          {/* Bento Grid Layout */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {services.map((service, index) => {
              const IconComponent = iconMap[service.iconName] || BookOpen;
              const isLarge = index === 0; // First card spans 2 columns

              return (
                <motion.div
                  key={service.id}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className={`group relative ${isLarge ? "lg:col-span-2 lg:row-span-1" : ""}`}
                >
                  {/* Glow effect on hover */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/50 to-secondary/50 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />

                  {/* Card */}
                  <div className={`relative h-full bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl shadow-xl overflow-hidden transition-all duration-500 ${isLarge ? "p-10" : "p-8"}`}>
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative z-10">
                      <motion.div
                        className={`${isLarge ? "w-20 h-20" : "w-16 h-16"} rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/10 flex items-center justify-center mb-6 group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-300`}
                        whileHover={{ rotate: [0, -5, 5, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        <IconComponent className={`${isLarge ? "h-10 w-10" : "h-8 w-8"} text-primary`} />
                      </motion.div>

                      <h3 className={`${isLarge ? "text-2xl" : "text-xl"} font-bold text-foreground mb-4 font-serif`}>
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>

                      <motion.div
                        className="mt-6 flex items-center text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={{ x: -10 }}
                        whileHover={{ x: 0 }}
                      >
                        Tìm hiểu thêm <ArrowRight className="ml-2 h-4 w-4" />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Featured Varieties Section */}
      <section className="py-32 relative">
        <div className="container px-4">
          <motion.div
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 px-4 py-1.5">
                Khám phá giống sầu
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground font-serif">
                Giống Sầu Riêng{" "}
                <span className="bg-gradient-to-r from-primary to-amber-600 bg-clip-text text-transparent">
                  Nổi Bật
                </span>
              </h2>
            </div>
            <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap" className="mt-6 md:mt-0">
              <Button
                asChild
                variant="ghost"
                className="text-primary hover:text-primary/80 hover:bg-primary/10 rounded-full px-6"
              >
                <Link href="/wiki">
                  Xem tất cả <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Horizontal Scroll Carousel */}
          <div className="overflow-x-auto pb-8 -mx-4 px-4 scrollbar-hide">
            <motion.div
              className="flex gap-8"
              style={{ minWidth: "max-content" }}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {varieties.map((variety, index) => (
                <motion.div
                  key={variety.id}
                  variants={fadeInUp}
                  className="w-[380px] shrink-0"
                >
                  <motion.div
                    className="group relative"
                    variants={imageHover}
                    initial="rest"
                    whileHover="hover"
                  >
                    {/* Glow effect */}
                    <div className="absolute -inset-2 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-3xl opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500" />

                    {/* Card */}
                    <div className="relative bg-white/80 backdrop-blur-xl border border-white/40 rounded-3xl shadow-xl overflow-hidden">
                      <div className="aspect-4/3 relative overflow-hidden">
                        <img
                          src={`https://images.unsplash.com/photo-1588165171080-c89acfa5ee83?w=800&q=80&fit=crop&sig=${index}`}
                          alt={variety.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                        <Badge className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-secondary border-0 shadow-lg">
                          {variety.origin.split("(")[0].trim()}
                        </Badge>

                        {/* Price tag */}
                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                          <div>
                            <h3 className="text-2xl font-bold text-white mb-1 font-serif">
                              {variety.name}
                            </h3>
                            <p className="text-white/80 text-sm line-clamp-1">
                              {variety.taste.split(".")[0]}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="flex items-center justify-between">
                          <span className="text-primary font-bold text-lg">
                            {variety.priceRange.split(" - ")[0]}
                          </span>
                          <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                            <Button
                              asChild
                              className="bg-gradient-to-r from-primary to-amber-500 hover:from-primary/90 hover:to-amber-500/90 text-primary-foreground rounded-full px-6 shadow-lg shadow-primary/20"
                            >
                              <Link href={`/wiki/${variety.slug}`}>
                                Chi tiết <ArrowRight className="ml-1 h-4 w-4" />
                              </Link>
                            </Button>
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        {/* Mesh gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-amber-500 to-secondary" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>

        <motion.div
          className="container px-4 text-center relative z-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-serif">
            Bắt đầu hành trình của bạn
          </h2>
          <p className="text-white/90 text-xl max-w-2xl mx-auto mb-12">
            Tham gia cộng đồng yêu sầu riêng lớn nhất Việt Nam. Học hỏi, chia sẻ và
            phát triển cùng nhau.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div variants={buttonVariants} initial="initial" whileHover="hover" whileTap="tap">
              <Button
                asChild
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-semibold px-10 py-6 text-lg rounded-full shadow-2xl"
              >
                <Link href="/shop">Khám phá Shop</Link>
              </Button>
            </motion.div>
            <motion.div variants={buttonVariants} initial="initial" whileHover="hover" whileTap="tap">
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-transparent border-2 border-white text-white hover:bg-white/20 font-semibold px-10 py-6 text-lg rounded-full"
              >
                <Link href="/ai-doctor">Thử AI Doctor</Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}