import { Link } from 'react-router-dom';
import AboutUs from './AboutUs.jsx';

function Home() {
  return (
    <main className="landing-page">
      <section className="landing-overlay">
        <h1 className="text-5xl font-bold text-white">
          Paradise Nursery
        </h1>
        <p className="max-w-xl text-lg text-white">
          Discover beautiful plants selected to make every room feel alive,
          healthier, and closer to nature.
        </p>
        <Link
          to="/products"
          className="mt-4 rounded bg-green-700 px-6 py-3 font-bold text-white hover:bg-green-800"
        >
          Get Started
        </Link>
        <AboutUs />
      </section>
    </main>
  );
}

export default Home;