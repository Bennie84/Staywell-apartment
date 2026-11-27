import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  KeyRound,
  Leaf,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { PageShell, SearchBar } from "../components/SiteChrome";
import { ApartmentCard } from "../components/ApartmentCard";
import "./HomePage.css";

const reviews = [
  {
    name: "Chiamaka N.",
    city: "Abuja, Nigeria",
    quote:
      "It felt less like checking into a rental and more like being welcomed into someone’s lovely home. Every detail was just right.",
    image: "photo-1534528741775-53994a69daeb",
  },
  {
    name: "Daniel A.",
    city: "Lagos, Nigeria",
    quote:
      "The apartment was even more beautiful in person. Check-in was effortless and the team were thoughtful from the moment we booked.",
    image: "photo-1500648767791-00dcc994a43e",
  },
  {
    name: "Zainab M.",
    city: "Abuja, Nigeria",
    quote:
      "A little pocket of calm in the middle of the city. I’ve already recommended Staywell to everyone planning a trip to Abuja.",
    image: "photo-1531123897727-8f129e1688ce",
  },
];

export function HomePage({
  apartments,
  bookings,
  blockedDates,
  favorites,
  toggleFavorite,
}) {
  const featured = apartments
    .filter((apartment) => apartment.featured)
    .slice(0, 4);
  return (
    <PageShell>
      <main>
        <section className="home-hero">
          <div className="hero-picture" />
          <div className="hero-shade" />
          <div className="hero-content page-container">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="eyebrow eyebrow-light">
                <Sparkles size={14} /> A more thoughtful way to stay
              </span>
              <h1>
                Find your place
                <br />
                in <em>Abuja.</em>
              </h1>
              <p>
                Considered apartments. Easy arrivals. A little more room to feel
                at home.
              </p>
              <div className="hero-note">
                <span className="avatar-stack">
                  <i>J</i>
                  <i>A</i>
                  <i>K</i>
                </span>
                <span>
                  Loved by guests from
                  <br />
                  <strong>all around the world</strong>
                </span>
                <span className="hero-stars">
                  <Star size={14} fill="currentColor" /> 4.9
                </span>
              </div>
            </motion.div>
            <div className="hero-caption">
              <span>01 — 06</span>
              <span>Gwarinpa · Abuja, Nigeria</span>
            </div>
          </div>
          <div className="hero-search-wrap page-container">
            <SearchBar />
          </div>
          <div className="hero-scroll">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={16} />
          </div>
        </section>

        <section className="section section-featured page-container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">A good place to begin</span>
              <h2>
                Stays worth
                <br className="mobile-break" /> staying for
                <span className="heading-period">.</span>
              </h2>
            </div>
            <div className="heading-aside">
              <p>
                Each space has its own story. All of them make room for yours.
              </p>
              <Link className="text-link" to="/explore">
                Explore all stays <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <div className="stay-grid">
            {featured.map((apartment) => (
              <ApartmentCard
                key={apartment.id}
                apartment={apartment}
                bookings={bookings}
                blockedDates={blockedDates}
                favorite={favorites.includes(apartment.id)}
                onFavorite={toggleFavorite}
              />
            ))}
          </div>
        </section>

        <section className="editorial-section">
          <div className="editorial-image">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
              alt="A calm, light-filled living room"
              loading="lazy"
            />
            <span className="image-caption">
              The Gwarinpa Penthouse · Abuja
            </span>
          </div>
          <div className="editorial-copy">
            <span className="eyebrow">More than a place to sleep</span>
            <h2>
              Come for the city.
              <br />
              <em>Stay for the feeling.</em>
            </h2>
            <p>
              We believe the right space can change the shape of a trip. So we
              bring together the character of a real home and the care of a
              really good host.
            </p>
            <Link to="/about" className="button button-outline">
              Get to know us <ArrowUpRight size={16} />
            </Link>
            <div className="editorial-stamp">
              <span>
                GOOD
                <br />
                DAYS
                <br />
                <i>start here</i>
              </span>
            </div>
          </div>
        </section>

        <section className="section reasons-section page-container">
          <div className="section-heading centered-heading">
            <div>
              <span className="eyebrow">The Staywell difference</span>
              <h2>
                Little things.
                <br />
                <em>Big difference.</em>
              </h2>
            </div>
            <p>
              Travel should feel exciting, not complicated. We’ve thought
              through the details so you can enjoy the good part.
            </p>
          </div>
          <div className="reason-grid">
            <div className="reason-card">
              <span className="reason-icon">
                <KeyRound size={20} />
              </span>
              <span className="reason-number">01</span>
              <h3>Arrive with ease</h3>
              <p>
                Simple, self-guided check-in means you can settle in on your own
                time.
              </p>
            </div>
            <div className="reason-card">
              <span className="reason-icon">
                <ShieldCheck size={20} />
              </span>
              <span className="reason-number">02</span>
              <h3>Feel looked after</h3>
              <p>
                Real people, thoughtful touches and a local team when you need
                us.
              </p>
            </div>
            <div className="reason-card">
              <span className="reason-icon">
                <Leaf size={20} />
              </span>
              <span className="reason-number">03</span>
              <h3>Live like you belong</h3>
              <p>
                Spaces in neighbourhoods we know and love, picked for how they
                feel.
              </p>
            </div>
          </div>
        </section>

        <section className="testimonial-section">
          <div className="testimonial-inner page-container">
            <div className="testimonial-intro">
              <span className="eyebrow eyebrow-light">
                Notes from the journey
              </span>
              <h2>
                Good stays
                <br />
                leave a <em>feeling.</em>
              </h2>
              <p>We’ll let our guests tell you the rest.</p>
            </div>
            <Swiper
              modules={[Autoplay, Pagination]}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              loop
              className="review-swiper"
            >
              {reviews.map((review) => (
                <SwiperSlide key={review.name}>
                  <div className="review-card">
                    <div className="review-stars">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                    <blockquote>“{review.quote}”</blockquote>
                    <div className="review-person">
                      <img
                        src={`https://images.unsplash.com/${review.image}?auto=format&fit=crop&w=100&h=100&q=80`}
                        alt=""
                      />
                      <span>
                        <strong>{review.name}</strong>
                        <small>{review.city}</small>
                      </span>
                      <span className="review-mark">“</span>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>

        <section className="home-cta page-container">
          <div className="cta-image">
            <img
              src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=85"
              alt="Warm light across a peaceful apartment"
              loading="lazy"
            />
          </div>
          <div className="cta-copy">
            <span className="eyebrow">Your next chapter</span>
            <h2>
              A good stay
              <br />
              changes <em>everything.</em>
            </h2>
            <p>Find the place that feels like it was waiting for you.</p>
            <Link to="/explore" className="button button-dark">
              Find your stay <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
