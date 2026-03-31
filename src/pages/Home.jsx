import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Section from '../components/Section'
import Footer from '../components/Footer'

const Home = () => {
  const destinations = [
    {
      id: 'lonavala',
      title: 'Lonavala',
      subtitle: 'The Jewel of Sahyadri',
      description: 'Nested in the Sahyadri mountains, Lonavala is a lush green retreat famous for its waterfalls, caves, and scenic viewpoints like Tiger Point.',
      image: 'https://images.unsplash.com/photo-1626583223726-b259a1ca244c?q=80&w=1200&auto=format&fit=crop',
      align: 'left'
    },
    {
      id: 'mahabaleshwar',
      title: 'Mahabaleshwar',
      subtitle: 'The Land of Strawberries',
      description: 'A vast plateau surrounded by deep valleys, Mahabaleshwar offers refreshing weather, stunning vistas of the Krishna River, and famous strawberry farms.',
      image: 'https://images.unsplash.com/photo-1598330106283-74d1264c767e?q=80&w=1200&auto=format&fit=crop',
      align: 'right'
    },
    {
      id: 'ajanta',
      title: 'Ajanta Caves',
      subtitle: 'Ancient Masterpieces',
      description: 'UNESCO World Heritage site featuring 30 rock-cut Buddhist cave monuments dating from the 2nd century BCE to about 480 CE.',
      image: 'https://images.unsplash.com/photo-1600741280327-0248e3a20790?q=80&w=1200&auto=format&fit=crop',
      align: 'left',
      pinned: true // This will pin the section for a longer scroll effect
    },
    {
      id: 'mumbai',
      title: 'Mumbai',
      subtitle: 'The City of Dreams',
      description: 'From the historic Gateway of India to the glamorous Marine Drive, Mumbai is a bustling metropolis where tradition meets modern luxury.',
      image: 'https://images.unsplash.com/photo-1570160897040-322711414543?q=80&w=1200&auto=format&fit=crop',
      align: 'right'
    }
  ]

  return (
    <div className="home-page">
      <Navbar />
      <Hero />
      <main>
        {destinations.map((dest) => (
          <Section 
            key={dest.id}
            id={dest.id}
            title={dest.title}
            subtitle={dest.subtitle}
            description={dest.description}
            image={dest.image}
            align={dest.align}
            pinned={dest.pinned}
          />
        ))}
      </main>
      <Footer />
    </div>
  )
}

export default Home
