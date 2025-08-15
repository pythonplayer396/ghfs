import { Coins, Gem, Crown } from "lucide-react";

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-fxg-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Why Choose FxG?</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            As part of the Fakepixel network, we're dedicated to creating fun, interactive events and features for our community.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="glass-effect p-8 rounded-xl hover:transform hover:scale-105 transition-all duration-300">
            <div className="text-center">
              <Coins className="w-16 h-16 text-fxg-purple mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-4">Coin Giveaways</h3>
              <p className="text-gray-400">
                Regular giveaways featuring millions of Fakepixel Skyblock coins for our community members.
              </p>
            </div>
          </div>

          <div className="glass-effect p-8 rounded-xl hover:transform hover:scale-105 transition-all duration-300">
            <div className="text-center">
              <Gem className="w-16 h-16 text-fxg-purple mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-4">Rare Items</h3>
              <p className="text-gray-400">
                Win exclusive in-game items and equipment that will enhance your Skyblock experience.
              </p>
            </div>
          </div>

          <div className="glass-effect p-8 rounded-xl hover:transform hover:scale-105 transition-all duration-300">
            <div className="text-center">
              <Crown className="w-16 h-16 text-fxg-purple mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-4">Exclusive Ranks</h3>
              <p className="text-gray-400">
                Compete for special ranks that showcase your dedication to the FxG community.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
