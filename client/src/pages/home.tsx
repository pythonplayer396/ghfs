import { Gift, Users, Rocket, ChevronDown, Coins, Gem, Crown } from "lucide-react";
import { Link } from "wouter";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

export default function Home() {
  const handleJoinCommunity = () => {
    // TODO: Implement actual Discord invite link
    window.open("#", "_blank");
  };

  const handleBoostNow = () => {
    // TODO: Implement actual boost link
    window.open("#", "_blank");
  };

  const scrollToFeatures = () => {
    const element = document.getElementById('features');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-hypixel-dark text-white font-inter antialiased min-h-screen">
      <Navigation />
      <main className="pt-16">
        {/* Hero Section */}
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Gaming setup background image */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&h=1380" 
              alt="Gaming setup background" 
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-hypixel-dark/60 via-hypixel-dark/80 to-hypixel-dark"></div>
          </div>

          <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
            <div className="animate-float">
              <Gift className="w-24 h-24 text-hypixel-green mb-6 animate-glow mx-auto" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-hypixel-green to-hypixel-gold bg-clip-text text-transparent">
              Welcome to FxG
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
              Your destination for exciting Fakepixel Skyblock giveaways. Whether you're after coins, rare items, or exclusive ranks, we've got something for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleJoinCommunity}
                className="bg-hypixel-green hover:bg-hypixel-green-light text-black transition-all duration-300 px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center"
              >
                <Users className="mr-2" />
                Join Community
              </button>
              <button 
                onClick={handleBoostNow}
                className="border-2 border-hypixel-green text-hypixel-green hover:bg-hypixel-green hover:text-black transition-all duration-300 px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center"
              >
                <Rocket className="mr-2" />
                Boost Now
              </button>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <button onClick={scrollToFeatures}>
              <ChevronDown className="text-hypixel-green text-2xl" />
            </button>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-hypixel-gray">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-hypixel-green to-hypixel-gold bg-clip-text text-transparent">
                Why Choose FxG?
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                As part of the Fakepixel network, we're dedicated to creating fun, interactive events and features for our community.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-hypixel-dark/50 border border-hypixel-green/20 p-8 rounded-xl hover:transform hover:scale-105 transition-all duration-300 hover:border-hypixel-green/40">
                <div className="text-center">
                  <Coins className="w-16 h-16 text-hypixel-green mb-4 mx-auto" />
                  <h3 className="text-xl font-semibold mb-4">Coin Giveaways</h3>
                  <p className="text-gray-400">
                    Regular giveaways featuring millions of Fakepixel Skyblock coins for our community members.
                  </p>
                </div>
              </div>

              <div className="bg-hypixel-dark/50 border border-hypixel-green/20 p-8 rounded-xl hover:transform hover:scale-105 transition-all duration-300 hover:border-hypixel-green/40">
                <div className="text-center">
                  <Gem className="w-16 h-16 text-hypixel-gold mb-4 mx-auto" />
                  <h3 className="text-xl font-semibold mb-4">Rare Items</h3>
                  <p className="text-gray-400">
                    Win exclusive in-game items and equipment that will enhance your Skyblock experience.
                  </p>
                </div>
              </div>

              <div className="bg-hypixel-dark/50 border border-hypixel-green/20 p-8 rounded-xl hover:transform hover:scale-105 transition-all duration-300 hover:border-hypixel-green/40">
                <div className="text-center">
                  <Crown className="w-16 h-16 text-hypixel-orange mb-4 mx-auto" />
                  <h3 className="text-xl font-semibold mb-4">Exclusive Ranks</h3>
                  <p className="text-gray-400">
                    Compete for special ranks that showcase your dedication to the FxG community.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="mt-16 text-center">
              <h3 className="text-2xl font-bold mb-8">Explore More</h3>
              <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                <Link href="/staff" className="block bg-hypixel-green/10 border border-hypixel-green/30 hover:border-hypixel-green hover:bg-hypixel-green/20 p-6 rounded-xl transition-all duration-300 text-center">
                  <h4 className="text-lg font-semibold text-hypixel-green mb-2">Meet Our Staff</h4>
                  <p className="text-gray-400 text-sm">Get to know our dedicated team members</p>
                </Link>
                <Link href="/updates" className="block bg-hypixel-gold/10 border border-hypixel-gold/30 hover:border-hypixel-gold hover:bg-hypixel-gold/20 p-6 rounded-xl transition-all duration-300 text-center">
                  <h4 className="text-lg font-semibold text-hypixel-gold mb-2">Latest Updates</h4>
                  <p className="text-gray-400 text-sm">Booster perks and carry services</p>
                </Link>
                <Link href="/contact" className="block bg-hypixel-orange/10 border border-hypixel-orange/30 hover:border-hypixel-orange hover:bg-hypixel-orange/20 p-6 rounded-xl transition-all duration-300 text-center">
                  <h4 className="text-lg font-semibold text-hypixel-orange mb-2">Get in Touch</h4>
                  <p className="text-gray-400 text-sm">Contact us for support or questions</p>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
