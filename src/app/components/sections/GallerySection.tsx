import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SectionHeading } from "../SectionHeading";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../ui/dialog";

import play320Avif from "@/assets/gallery/optimized/play-320.avif";
import play480Avif from "@/assets/gallery/optimized/play-480.avif";
import play768Avif from "@/assets/gallery/optimized/play-768.avif";
import play320Webp from "@/assets/gallery/optimized/play-320.webp";
import play480Webp from "@/assets/gallery/optimized/play-480.webp";
import play768Webp from "@/assets/gallery/optimized/play-768.webp";
import playJpg from "@/assets/gallery/optimized/play.jpg";

import reading320Avif from "@/assets/gallery/optimized/reading-320.avif";
import reading480Avif from "@/assets/gallery/optimized/reading-480.avif";
import reading768Avif from "@/assets/gallery/optimized/reading-768.avif";
import reading320Webp from "@/assets/gallery/optimized/reading-320.webp";
import reading480Webp from "@/assets/gallery/optimized/reading-480.webp";
import reading768Webp from "@/assets/gallery/optimized/reading-768.webp";
import readingJpg from "@/assets/gallery/optimized/reading.jpg";

import nap320Avif from "@/assets/gallery/optimized/nap-320.avif";
import nap480Avif from "@/assets/gallery/optimized/nap-480.avif";
import nap768Avif from "@/assets/gallery/optimized/nap-768.avif";
import nap320Webp from "@/assets/gallery/optimized/nap-320.webp";
import nap480Webp from "@/assets/gallery/optimized/nap-480.webp";
import nap768Webp from "@/assets/gallery/optimized/nap-768.webp";
import napJpg from "@/assets/gallery/optimized/nap.jpg";

import outdoor320Avif from "@/assets/gallery/optimized/outdoor-320.avif";
import outdoor480Avif from "@/assets/gallery/optimized/outdoor-480.avif";
import outdoor768Avif from "@/assets/gallery/optimized/outdoor-768.avif";
import outdoor320Webp from "@/assets/gallery/optimized/outdoor-320.webp";
import outdoor480Webp from "@/assets/gallery/optimized/outdoor-480.webp";
import outdoor768Webp from "@/assets/gallery/optimized/outdoor-768.webp";
import outdoorJpg from "@/assets/gallery/optimized/outdoor.jpg";

import meals320Avif from "@/assets/gallery/optimized/meals-320.avif";
import meals480Avif from "@/assets/gallery/optimized/meals-480.avif";
import meals768Avif from "@/assets/gallery/optimized/meals-768.avif";
import meals320Webp from "@/assets/gallery/optimized/meals-320.webp";
import meals480Webp from "@/assets/gallery/optimized/meals-480.webp";
import meals768Webp from "@/assets/gallery/optimized/meals-768.webp";
import mealsJpg from "@/assets/gallery/optimized/meals.jpg";

import learning320Avif from "@/assets/gallery/optimized/learning-320.avif";
import learning480Avif from "@/assets/gallery/optimized/learning-480.avif";
import learning768Avif from "@/assets/gallery/optimized/learning-768.avif";
import learning320Webp from "@/assets/gallery/optimized/learning-320.webp";
import learning480Webp from "@/assets/gallery/optimized/learning-480.webp";
import learning768Webp from "@/assets/gallery/optimized/learning-768.webp";
import learningJpg from "@/assets/gallery/optimized/learning.jpg";

import home320Avif from "@/assets/gallery/optimized/home-320.avif";
import home480Avif from "@/assets/gallery/optimized/home-480.avif";
import home768Avif from "@/assets/gallery/optimized/home-768.avif";
import home320Webp from "@/assets/gallery/optimized/home-320.webp";
import home480Webp from "@/assets/gallery/optimized/home-480.webp";
import home768Webp from "@/assets/gallery/optimized/home-768.webp";
import homeJpg from "@/assets/gallery/optimized/home.jpg";

import circle320Avif from "@/assets/gallery/optimized/circle-320.avif";
import circle480Avif from "@/assets/gallery/optimized/circle-480.avif";
import circle768Avif from "@/assets/gallery/optimized/circle-768.avif";
import circle320Webp from "@/assets/gallery/optimized/circle-320.webp";
import circle480Webp from "@/assets/gallery/optimized/circle-480.webp";
import circle768Webp from "@/assets/gallery/optimized/circle-768.webp";
import circleJpg from "@/assets/gallery/optimized/circle.jpg";

type ResponsiveImage = {
  alt: string;
  avifSrcSet: string;
  webpSrcSet: string;
  fallback: string;
  width: number;
  height: number;
};

type Scene = {
  key: string;
  label: string;
  caption: string;
  bg: string;
  photo?: ResponsiveImage;
  render?: (large?: boolean) => React.ReactNode;
};

const TILE_SIZES = "(max-width: 768px) 50vw, 25vw";
const LIGHTBOX_SIZES = "(max-width: 640px) 100vw, 512px";

function srcSet(urls: [string, string, string]) {
  return `${urls[0]} 320w, ${urls[1]} 480w, ${urls[2]} 768w`;
}

const SCENES: Scene[] = [
  {
    key: "play",
    label: "Play Area",
    caption: "A bright corner full of blocks, toys, and imagination.",
    bg: "linear-gradient(160deg,#FFF3D8,#FDE7C8)",
    photo: {
      alt: "Indoor playroom with a teepee, plush animal rockers, and fruit-shaped bean bag chairs",
      avifSrcSet: srcSet([play320Avif, play480Avif, play768Avif]),
      webpSrcSet: srcSet([play320Webp, play480Webp, play768Webp]),
      fallback: playJpg,
      width: 1024,
      height: 768,
    },
  },
  {
    key: "reading",
    label: "Reading Corner",
    caption: "Cozy stories and soft cushions for quiet time.",
    bg: "linear-gradient(160deg,#E4F3FB,#DCEBF7)",
    photo: {
      alt: "Fruit-shaped bean bag chairs with books and a wooden activity cube by a bookshelf",
      avifSrcSet: srcSet([reading320Avif, reading480Avif, reading768Avif]),
      webpSrcSet: srcSet([reading320Webp, reading480Webp, reading768Webp]),
      fallback: readingJpg,
      width: 1024,
      height: 768,
    },
  },
  {
    key: "nap",
    label: "Nap Area",
    caption: "Calm, peaceful rest to recharge little bodies.",
    bg: "linear-gradient(160deg,#EDE7FB,#E4E8FB)",
    photo: {
      alt: "Two low nap cots with patterned blankets on a soft play mat in a sunny room",
      avifSrcSet: srcSet([nap320Avif, nap480Avif, nap768Avif]),
      webpSrcSet: srcSet([nap320Webp, nap480Webp, nap768Webp]),
      fallback: napJpg,
      width: 1024,
      height: 768,
    },
  },
  {
    key: "outdoor",
    label: "Outdoor Play",
    caption: "Fresh air, sunshine, and room to run and grow.",
    bg: "linear-gradient(160deg,#DDF3FB,#E8F6EE)",
    photo: {
      alt: "Fenced backyard patio with a playhouse, slide, picnic table, and ride-on toys",
      avifSrcSet: srcSet([outdoor320Avif, outdoor480Avif, outdoor768Avif]),
      webpSrcSet: srcSet([outdoor320Webp, outdoor480Webp, outdoor768Webp]),
      fallback: outdoorJpg,
      width: 1024,
      height: 768,
    },
  },
  {
    key: "meals",
    label: "Meal & Snack Setup",
    caption: "Healthy, provided meals shared together.",
    bg: "linear-gradient(160deg,#FFF3D8,#FDEBD8)",
    photo: {
      alt: "Colorful children's meals with fruit, yogurt, heart-shaped pancakes, and toddler utensils",
      avifSrcSet: srcSet([meals320Avif, meals480Avif, meals768Avif]),
      webpSrcSet: srcSet([meals320Webp, meals480Webp, meals768Webp]),
      fallback: mealsJpg,
      width: 1024,
      height: 768,
    },
  },
  {
    key: "learning",
    label: "Learning Materials",
    caption: "Crayons, letters, and hands-on discovery.",
    bg: "linear-gradient(160deg,#E8F6EE,#DDF3FB)",
    photo: {
      alt: "Outdoor picnic table set with alphabet puzzles, crayons, paints, and picture books",
      avifSrcSet: srcSet([learning320Avif, learning480Avif, learning768Avif]),
      webpSrcSet: srcSet([learning320Webp, learning480Webp, learning768Webp]),
      fallback: learningJpg,
      width: 768,
      height: 1024,
    },
  },
  {
    key: "home",
    label: "Our Home",
    caption: "A warm, home-like setting children love.",
    bg: "linear-gradient(160deg,#DDF3FB,#FFF3D8)",
    photo: {
      alt: "Rainbow-painted wooden fence along a sunny walkway outside the daycare",
      avifSrcSet: srcSet([home320Avif, home480Avif, home768Avif]),
      webpSrcSet: srcSet([home320Webp, home480Webp, home768Webp]),
      fallback: homeJpg,
      width: 1024,
      height: 768,
    },
  },
  {
    key: "circle",
    label: "Circle Time",
    caption: "Songs, colors, and shapes we learn together.",
    bg: "linear-gradient(160deg,#FDE7EF,#FFF3D8)",
    photo: {
      alt: "Child-sized tables and chairs indoors looking out to a backyard play area",
      avifSrcSet: srcSet([circle320Avif, circle480Avif, circle768Avif]),
      webpSrcSet: srcSet([circle320Webp, circle480Webp, circle768Webp]),
      fallback: circleJpg,
      width: 1024,
      height: 768,
    },
  },
];

function SceneMedia({ scene, large = false }: { scene: Scene; large?: boolean }) {
  if (scene.photo) {
    const { photo } = scene;
    return (
      <picture>
        <source type="image/avif" srcSet={photo.avifSrcSet} sizes={large ? LIGHTBOX_SIZES : TILE_SIZES} />
        <source type="image/webp" srcSet={photo.webpSrcSet} sizes={large ? LIGHTBOX_SIZES : TILE_SIZES} />
        <img
          src={photo.fallback}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
    );
  }

  return (
    <div className="absolute inset-0" aria-hidden="true">
      {scene.render?.(large)}
    </div>
  );
}

export function GallerySection() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<Scene | null>(null);

  return (
    <section id="gallery" className="relative py-24 md:py-28 bg-cream-100">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Peek Inside Qpid"
          eyebrowColor="var(--qpid-yellow)"
          title={
            <>
              A little tour of our <span className="text-qpid-green">happy spaces</span>
            </>
          }
          subtitle="A peek at the warm, playful corners where children spend their day."
        />

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-5">
          {SCENES.map((s, i) => (
            <motion.button
              key={s.key}
              type="button"
              onClick={() => setActive(s)}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduce ? undefined : { y: -6, rotate: i % 2 ? 1 : -1 }}
              className="group relative text-left rounded-3xl overflow-hidden border border-sand-300 shadow-[0_8px_24px_rgba(107,78,61,0.08)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-qpid-yellow/40"
            >
              <div className="relative aspect-square" style={{ background: s.bg }}>
                <SceneMedia scene={s} />
              </div>
              <div className="absolute bottom-0 inset-x-0 bg-white/85 backdrop-blur-sm px-3 py-2">
                <span className="font-heading font-bold text-cocoa-600 text-[0.95rem]">
                  {s.label}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-lg rounded-[2rem] border-sand-300 bg-white p-0 overflow-hidden">
          {active && (
            <>
              <div className="relative aspect-[4/3]" style={{ background: active.bg }}>
                <SceneMedia scene={active} large />
              </div>
              <div className="p-6">
                <DialogTitle className="font-heading text-cocoa-600 text-[1.5rem]">
                  {active.label}
                </DialogTitle>
                <DialogDescription className="mt-1 text-cocoa-400 font-body text-[1rem]">
                  {active.caption}
                </DialogDescription>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
