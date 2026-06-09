"use client";

import Image from "next/image";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Gem,
  HeartHandshake,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Scissors,
  Sparkles,
  Star,
  Users
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const WHATSAPP_PHONE = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || "";

const services = [
  ["Haircut & Styling", Scissors, "Precision cuts, blowouts, and finish-ready styling."],
  ["Hair Colouring", Sparkles, "Rich global shades with shine-preserving care."],
  ["Hair Highlighting", Gem, "Face-framing, balayage, and dimensional color work."],
  ["Keratin Treatment", CheckCircle2, "Smooth, glossy, manageable hair with premium care."],
  ["Hair Straightening", ArrowRight, "Sleek transformations with professional technique."],
  ["Hair Spa", HeartHandshake, "Relaxing nourishment for scalp, strength, and shine."],
  ["Facial & Cleanup", Sparkles, "Fresh, glowing skin rituals for everyday radiance."],
  ["D-Tan", Star, "Brightening care for a refreshed, even look."],
  ["Bridal Services", Award, "Elegant makeup, hair, and finishing for your big day."],
  ["Body Waxing", CheckCircle2, "Clean, hygienic, detail-focused waxing services."],
  ["Children's Haircuts", Users, "Comfortable, family-friendly grooming for children."],
  ["Shaving & Grooming", Scissors, "Sharp beard shaping, shaving, and modern grooming."]
];

const reasons = [
  "Experienced Artists",
  "Premium Hygiene Standards",
  "Personalized Styling",
  "Trendy Hair Transformations",
  "Family-Friendly Environment",
  "Affordable Luxury"
];

const testimonials = [
  {
    name: "Priya Kumari",
    service: "Hair spa and facial",
    text: "The team made the whole experience calm, polished, and personal. My hair looked healthier instantly and the service felt truly premium."
  },
  {
    name: "Amit Raj",
    service: "Haircut and grooming",
    text: "Clean setup, skilled stylist, and a very professional finish. It is the salon I recommend when someone asks for a good cut in Katihar."
  },
  {
    name: "Neha Singh",
    service: "Bridal styling",
    text: "They listened carefully and created exactly the look I wanted. Elegant, neat, and photographed beautifully."
  }
];

const gallery = [
  {
    src: "/images/gallery-hair-color.png",
    title: "Dimensional Hair Color",
    tag: "Before / After Glow",
    className: "md:row-span-2"
  },
  {
    src: "/images/gallery-bridal.png",
    title: "Bridal Beauty",
    tag: "Signature Finish",
    className: ""
  },
  {
    src: "/images/gallery-grooming.png",
    title: "Men's Grooming",
    tag: "Sharp Detailing",
    className: ""
  },
  {
    src: "/images/hero-salon.png",
    title: "Luxury Salon Atmosphere",
    tag: "Premium Experience",
    className: "md:col-span-2"
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 }
};

function whatsappUrl(message) {
  const encoded = encodeURIComponent(message);
  return WHATSAPP_PHONE ? `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
}

function Counter({ value, suffix = "", label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1600, bounce: 0 });
  const rounded = useTransform(spring, (latest) => `${Math.round(latest)}${suffix}`);
  const [display, setDisplay] = useState(`0${suffix}`);

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", setDisplay);
    return () => unsubscribe();
  }, [rounded]);

  return (
    <div ref={ref} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl">
      <div className="font-display text-4xl font-semibold text-white">{display}</div>
      <div className="mt-1 text-sm text-white/58">{label}</div>
    </div>
  );
}

function SectionIntro({ eyebrow, title, children }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="mx-auto mb-10 max-w-3xl text-center"
    >
      <p className="font-button text-xs font-bold uppercase tracking-[0.28em] text-gold">{eyebrow}</p>
      <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] text-white md:text-6xl">{title}</h2>
      <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/62 md:text-lg">{children}</p>
    </motion.div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const bookingMessage = useMemo(
    () =>
      "Hello THE COMBKALA FAMILY SALON, I want to book an appointment. Please share available slots.",
    []
  );

  function submitBooking(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      "Hello THE COMBKALA FAMILY SALON, I want to book an appointment.",
      `Name: ${form.get("name")}`,
      `Mobile: ${form.get("mobile")}`,
      `Service: ${form.get("service")}`,
      `Preferred Date: ${form.get("date")}`,
      `Message: ${form.get("message") || "N/A"}`
    ].join("\n");
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <main className="min-h-screen overflow-hidden bg-ink text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_16%_18%,rgba(212,175,55,0.16),transparent_32%),radial-gradient(circle_at_82%_30%,rgba(168,109,119,0.12),transparent_26%),linear-gradient(180deg,#0A0A0A_0%,#11100D_44%,#090909_100%)]" />

      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/8 bg-ink/55 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#home" className="group flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold shadow-glow">
              <Scissors size={20} />
            </span>
            <span>
              <span className="block font-display text-lg font-semibold leading-none">THE COMBKALA</span>
              <span className="font-button text-[10px] font-bold uppercase tracking-[0.24em] text-white/48">
                Family Salon
              </span>
            </span>
          </a>
          <div className="hidden items-center gap-8 font-button text-sm font-bold text-white/70 md:flex">
            {["Services", "Gallery", "Reviews", "Booking", "Location"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-gold">
                {item}
              </a>
            ))}
          </div>
          <a
            href={whatsappUrl(bookingMessage)}
            className="hidden items-center gap-2 rounded-full border border-gold/40 bg-gold px-5 py-3 font-button text-sm font-extrabold text-black shadow-glow transition hover:-translate-y-0.5 hover:bg-white md:flex"
          >
            <MessageCircle size={17} />
            WhatsApp
          </a>
          <button
            aria-label="Open menu"
            onClick={() => setMenuOpen((current) => !current)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/5 md:hidden"
          >
            <Menu size={20} />
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-white/10 bg-ink/95 px-5 py-5 md:hidden">
            <div className="grid gap-4 font-button text-sm font-bold text-white/76">
              {["Services", "Gallery", "Reviews", "Booking", "Location"].map((item) => (
                <a key={item} onClick={() => setMenuOpen(false)} href={`#${item.toLowerCase()}`}>
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="relative min-h-screen pt-24">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-salon.png"
            alt="Luxury salon interior at THE COMBKALA FAMILY SALON"
            fill
            priority
            className="object-cover object-center opacity-[0.58]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#0A0A0A_0%,rgba(10,10,10,0.88)_34%,rgba(10,10,10,0.45)_68%,rgba(10,10,10,0.18)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />
        </div>

        <div className="relative mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-[1.06fr_0.94fr] md:px-8">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.85, ease: "easeOut" }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/[0.06] px-4 py-2 text-sm text-champagne backdrop-blur-xl">
              <Star size={15} className="fill-gold text-gold" />
              Trusted by 90+ happy customers in Katihar
            </div>
            <h1 className="mt-7 max-w-4xl font-display text-5xl font-semibold leading-[0.98] text-white md:text-7xl lg:text-8xl">
              Katihar's Premium Family Salon Experience
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/72 md:text-xl">
              Professional Hair, Beauty & Grooming Services Trusted by 90+ Happy Customers with 4.9 Reviews.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="#booking"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-gold px-7 py-4 font-button text-sm font-extrabold uppercase tracking-[0.12em] text-black shadow-glow transition hover:-translate-y-1 hover:bg-white"
              >
                Book Appointment
                <Calendar size={18} className="transition group-hover:rotate-12" />
              </a>
              <a
                href={whatsappUrl(bookingMessage)}
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/14 bg-white/[0.08] px-7 py-4 font-button text-sm font-extrabold uppercase tracking-[0.12em] text-white backdrop-blur-xl transition hover:-translate-y-1 hover:border-gold/60 hover:text-gold"
              >
                WhatsApp Now
                <MessageCircle size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 26 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="grid gap-4 sm:grid-cols-2 md:pt-32"
          >
            {[
              ["4.9", "Rating", Star],
              ["94+", "Reviews", MessageCircle],
              ["Expert", "Stylists", Scissors],
              ["Premium", "Experience", Award]
            ].map(([value, label, Icon], index) => (
              <motion.div
                key={label}
                animate={{ y: [0, index % 2 ? 10 : -10, 0] }}
                transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}
                className="rounded-3xl border border-white/12 bg-white/[0.075] p-5 shadow-card backdrop-blur-2xl"
              >
                <Icon size={22} className="text-gold" />
                <div className="mt-5 font-display text-4xl font-semibold">{value}</div>
                <div className="mt-1 font-button text-xs font-bold uppercase tracking-[0.2em] text-white/52">{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 py-8 md:grid-cols-4 md:px-8">
        <Counter value={4} label="Average Rating" suffix=".9" />
        <Counter value={94} label="Google Inspired Reviews" suffix="+" />
        <Counter value={12} label="Signature Services" suffix="+" />
        <Counter value={100} label="Family Salon Comfort" suffix="%" />
      </section>

      <section id="services" className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionIntro eyebrow="Services" title="Every transformation, refined with care">
          From everyday grooming to bridal elegance, Combkala brings premium technique, hygiene, and personal attention into one family-friendly salon experience.
        </SectionIntro>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map(([name, Icon, description], index) => (
            <motion.article
              key={name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.55, delay: index * 0.035 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-gold/50 hover:bg-white/[0.07]"
            >
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gold/10 blur-2xl transition group-hover:bg-gold/25" />
              <div className="relative grid h-12 w-12 place-items-center rounded-2xl border border-gold/30 bg-gold/10 text-gold">
                <Icon size={22} />
              </div>
              <h3 className="relative mt-7 font-display text-2xl font-semibold text-white">{name}</h3>
              <p className="relative mt-3 min-h-16 text-sm leading-6 text-white/58">{description}</p>
              <div className="relative mt-6 flex items-center gap-2 font-button text-xs font-extrabold uppercase tracking-[0.18em] text-gold">
                Explore
                <ChevronRight size={15} className="transition group-hover:translate-x-1" />
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/8 bg-white/[0.025] py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <p className="font-button text-xs font-bold uppercase tracking-[0.28em] text-gold">Why Choose Combkala</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] text-white md:text-6xl">
              Luxury that still feels personal.
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/62">
              THE COMBKALA FAMILY SALON blends experienced artistry with warm service, so every client feels seen, styled, and completely comfortable.
            </p>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-ink/58 p-5 backdrop-blur-xl"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold text-black">
                  <CheckCircle2 size={19} />
                </span>
                <span className="font-button text-sm font-extrabold uppercase tracking-[0.1em] text-white/82">{reason}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionIntro eyebrow="Gallery" title="A salon experience made to be noticed">
          Explore a premium visual story of glow-ups, bridal finishing, expert grooming, and the calm luxury of a modern beauty space.
        </SectionIntro>
        <div className="grid auto-rows-[280px] gap-5 md:grid-cols-3">
          {gallery.map((item, index) => (
            <motion.figure
              key={item.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.65, delay: index * 0.08 }}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-card ${item.className}`}
            >
              <Image src={item.src} alt={item.title} fill className="object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/86 via-black/20 to-transparent" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-button text-xs font-bold uppercase tracking-[0.2em] text-gold">{item.tag}</p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-white">{item.title}</h3>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      <section id="reviews" className="bg-champagne/[0.04] py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionIntro eyebrow="Testimonials" title="Google-style praise, premium trust">
            Review cards designed around what clients care about most: skill, comfort, hygiene, and a finish that feels special.
          </SectionIntro>
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((review, index) => (
              <motion.article
                key={review.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                className="rounded-3xl border border-white/10 bg-white/[0.055] p-7 backdrop-blur-xl"
              >
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} size={17} className="fill-gold" />
                  ))}
                </div>
                <p className="mt-6 text-base leading-8 text-white/70">"{review.text}"</p>
                <div className="mt-7 border-t border-white/10 pt-5">
                  <h3 className="font-display text-2xl font-semibold text-white">{review.name}</h3>
                  <p className="mt-1 text-sm text-white/45">{review.service}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-[0.95fr_1.05fr] md:px-8">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <Image
            src="/images/gallery-bridal.png"
            alt="Premium bridal salon service"
            width={900}
            height={1100}
            className="h-full max-h-[620px] w-full rounded-3xl border border-white/10 object-cover shadow-card"
          />
        </motion.div>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="self-center"
        >
          <p className="font-button text-xs font-bold uppercase tracking-[0.28em] text-gold">About</p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] text-white md:text-6xl">
            A family salon shaped by passion, precision, and trust.
          </h2>
          <p className="mt-6 text-lg leading-8 text-white/66">
            THE COMBKALA FAMILY SALON was built for people who want professional beauty service without losing the warmth of a neighborhood salon. Every haircut, facial, color session, bridal look, and grooming detail is handled with creativity, patience, and genuine care.
          </p>
          <p className="mt-5 text-lg leading-8 text-white/66">
            Located at the heart of Katihar, the salon focuses on clean technique, modern styling, premium hygiene, and customer satisfaction that clients can feel from the consultation to the final mirror check.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {["Creative Styling", "Hygienic Tools", "Customer First"].map((badge) => (
              <span key={badge} className="rounded-full border border-gold/30 bg-gold/10 px-4 py-2 font-button text-xs font-bold uppercase tracking-[0.16em] text-champagne">
                {badge}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="booking" className="relative px-5 py-20 md:px-8">
        <div className="absolute inset-x-0 top-20 -z-10 h-80 bg-gold/10 blur-[120px]" />
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2rem] border border-white/10 bg-white/[0.055] p-5 shadow-card backdrop-blur-2xl md:grid-cols-[0.82fr_1.18fr] md:p-9">
          <div className="rounded-[1.5rem] bg-ink/72 p-7">
            <p className="font-button text-xs font-bold uppercase tracking-[0.28em] text-gold">Book Now</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] text-white md:text-5xl">
              Your next glow-up starts with one message.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/62">
              Share your preferred service and date. The form opens WhatsApp with the appointment details ready to send.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4 text-white/72">
                <Phone className="text-gold" size={20} />
                <span>WhatsApp appointment support</span>
              </div>
              <div className="flex items-center gap-4 text-white/72">
                <Clock className="text-gold" size={20} />
                <span>Quick slot confirmation</span>
              </div>
              <div className="flex items-center gap-4 text-white/72">
                <MapPin className="text-gold" size={20} />
                <span>Daulat Ram Chowk, Gami Tola</span>
              </div>
            </div>
          </div>

          <form onSubmit={submitBooking} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <input name="name" required placeholder="Name" className="field" />
              <input name="mobile" required placeholder="Mobile Number" inputMode="tel" className="field" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <select name="service" required className="field">
                <option value="">Service</option>
                {services.map(([service]) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
              <input name="date" required type="date" className="field" />
            </div>
            <textarea name="message" placeholder="Message" rows={5} className="field resize-none" />
            <button className="group mt-2 inline-flex items-center justify-center gap-3 rounded-full bg-gold px-7 py-4 font-button text-sm font-extrabold uppercase tracking-[0.13em] text-black shadow-glow transition hover:-translate-y-1 hover:bg-white">
              Send Booking Request
              <MessageCircle size={18} className="transition group-hover:rotate-12" />
            </button>
          </form>
        </div>
      </section>

      <section id="location" className="mx-auto max-w-7xl px-5 pb-28 pt-8 md:px-8">
        <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-ink/68 p-6 backdrop-blur-xl md:grid-cols-[1fr_1.2fr] md:p-8">
          <div>
            <p className="font-button text-xs font-bold uppercase tracking-[0.28em] text-gold">Location</p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-white">Visit THE COMBKALA FAMILY SALON</h2>
            <p className="mt-5 text-lg leading-8 text-white/64">
              Daulat Ram Chowk, Gami Tola, Katihar, Bihar 854105
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Daulat%20Ram%20Chowk%2C%20Gami%20Tola%2C%20Katihar%2C%20Bihar%20854105"
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-3 rounded-full border border-gold/35 px-6 py-3 font-button text-sm font-extrabold uppercase tracking-[0.12em] text-gold transition hover:bg-gold hover:text-black"
            >
              Open Map
              <MapPin size={17} />
            </a>
          </div>
          <div className="min-h-[320px] overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(135deg,rgba(212,175,55,0.18),rgba(93,138,118,0.12)),url('/images/hero-salon.png')] bg-cover bg-center">
            <div className="flex h-full min-h-[320px] items-end bg-black/42 p-6">
              <div className="rounded-2xl border border-white/12 bg-black/55 p-5 backdrop-blur-xl">
                <p className="font-display text-2xl font-semibold text-white">Katihar, Bihar</p>
                <p className="mt-2 text-sm text-white/62">Premium hair, beauty, and grooming services for the whole family.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-10 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 text-sm text-white/48 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-2xl font-semibold text-white">THE COMBKALA FAMILY SALON</p>
          <p>Daulat Ram Chowk, Gami Tola, Katihar, Bihar 854105</p>
        </div>
      </footer>

      <a
        aria-label="WhatsApp booking"
        href={whatsappUrl(bookingMessage)}
        className="fixed bottom-5 right-5 z-50 grid h-16 w-16 place-items-center rounded-full bg-[#25D366] text-black shadow-[0_20px_60px_rgba(37,211,102,0.35)] transition hover:-translate-y-1"
      >
        <MessageCircle size={28} />
      </a>
    </main>
  );
}
