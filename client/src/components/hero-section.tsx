import { Gift, Users, Rocket, ChevronDown } from "lucide-react";

export default function HeroSection() {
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
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gaming setup background image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&h=1380" 
          alt="Gaming setup background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-fxg-dark/60 via-fxg-dark/80 to-fxg-dark"></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <div className="animate-float">
          <Gift className="w-24 h-24 text-fxg-purple mb-6 animate-glow mx-auto" />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-fxg-purple to-fxg-purple-light bg-clip-text text-transparent">
          Welcome to FxG
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
          Your destination for exciting Fakepixel Skyblock giveaways. Whether you're after coins, rare items, or exclusive ranks, we've got something for you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={handleJoinCommunity}
            className="bg-fxg-purple hover:bg-fxg-purple-light transition-all duration-300 px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center"
          >
            <Users className="mr-2" />
            Join Community
          </button>
          <button 
            onClick={handleBoostNow}
            className="border-2 border-fxg-purple text-fxg-purple hover:bg-fxg-purple hover:text-white transition-all duration-300 px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center"
          >
            <Rocket className="mr-2" />
            Boost Now
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button onClick={scrollToFeatures}>
          <ChevronDown className="text-fxg-purple text-2xl" />
        </button>
      </div>
    </section>
  );
}
