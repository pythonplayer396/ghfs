import { useState } from "react";
import { 
  Badge, 
  Calendar, 
  Headphones, 
  Zap, 
  Percent, 
  Star, 
  Info, 
  Swords,
  Castle
} from "lucide-react";

export default function UpdatesSection() {
  const [activeTab, setActiveTab] = useState<'dungeon' | 'slayer'>('dungeon');

  const handleLearnMore = () => {
    // TODO: Implement redirect to dedicated booster perks page
    window.open("#", "_blank");
  };

  const boosterPerks = [
    {
      icon: Badge,
      title: "Custom Rank",
      description: "Create a rank with any name, colour, and icon."
    },
    {
      icon: Calendar,
      title: "Weekly Giveaways",
      description: "Exclusive giveaways with prizes worth at least 50M coins."
    },
    {
      icon: Headphones,
      title: "Priority Support",
      description: "Faster assistance from our staff."
    },
    {
      icon: Zap,
      title: "Expedited Payouts",
      description: "Quick and hassle-free rewards."
    },
    {
      icon: Percent,
      title: "Exclusive Discounts",
      description: "10% off all carrier services."
    },
    {
      icon: Star,
      title: "Distinct Role Display",
      description: "Stand out in the server with a separate role display."
    }
  ];

  const dungeonCarries = [
    {
      floor: "Floor 1",
      mode: "Normal",
      price: "500K coins",
      requirements: "Combat 15+",
      modeColor: "bg-green-500/20 text-green-400"
    },
    {
      floor: "Floor 1",
      mode: "Master",
      price: "5M coins",
      requirements: "Catacombs 24+",
      modeColor: "bg-red-500/20 text-red-400"
    },
    {
      floor: "Floor 7",
      mode: "Normal",
      price: "15M coins",
      requirements: "Catacombs 19+",
      modeColor: "bg-green-500/20 text-green-400"
    },
    {
      floor: "Floor 7",
      mode: "Master",
      price: "75M coins",
      requirements: "Catacombs 29+",
      modeColor: "bg-red-500/20 text-red-400"
    }
  ];

  return (
    <section id="updates" className="py-20 bg-fxg-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Latest Updates</h2>
          <p className="text-gray-400 text-lg">Stay up to date with our newest features and services</p>
        </div>

        {/* Booster Perks Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4 text-fxg-purple">Booster Perks</h3>
            <p className="text-gray-400 text-lg">Boosting FxG comes with premium benefits</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {boosterPerks.map((perk, index) => {
              const IconComponent = perk.icon;
              return (
                <div 
                  key={index}
                  className="bg-fxg-dark p-6 rounded-xl border border-fxg-purple/20 hover:border-fxg-purple/40 transition-all duration-300"
                >
                  <IconComponent className="text-fxg-purple text-2xl mb-3" />
                  <h4 className="text-lg font-semibold mb-2">{perk.title}</h4>
                  <p className="text-gray-400 text-sm">{perk.description}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <button 
              onClick={handleLearnMore}
              className="bg-fxg-purple hover:bg-fxg-purple-light transition-all duration-300 px-8 py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center mx-auto"
            >
              <Info className="mr-2" />
              Learn More
            </button>
          </div>
        </div>

        {/* Carry Services Section */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4 text-fxg-purple">Carry Services</h3>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">
              If you're struggling with dungeons or slayer quests, FxG's professional carriers are here to help – completing runs in under 5 minutes with high accuracy.
            </p>
          </div>

          {/* Service Tabs */}
          <div className="flex justify-center mb-8 space-x-4">
            <button 
              onClick={() => setActiveTab('dungeon')}
              className={`px-6 py-3 rounded-lg font-medium flex items-center transition-colors ${
                activeTab === 'dungeon' 
                  ? 'bg-fxg-purple text-white' 
                  : 'bg-fxg-gray-light text-gray-300 hover:bg-fxg-purple'
              }`}
            >
              <Castle className="mr-2" />
              Dungeon Carries
            </button>
            <button 
              onClick={() => setActiveTab('slayer')}
              className={`px-6 py-3 rounded-lg font-medium flex items-center transition-colors ${
                activeTab === 'slayer' 
                  ? 'bg-fxg-purple text-white' 
                  : 'bg-fxg-gray-light text-gray-300 hover:bg-fxg-purple'
              }`}
            >
              <Swords className="mr-2" />
              Slayer Carries
            </button>
          </div>

          {/* Dungeon Carry Section */}
          {activeTab === 'dungeon' && (
            <div className="space-y-8">
              <div className="overflow-x-auto">
                <table className="w-full bg-fxg-dark rounded-xl overflow-hidden">
                  <thead className="bg-fxg-purple">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold">Floor</th>
                      <th className="px-6 py-4 text-left font-semibold">Mode</th>
                      <th className="px-6 py-4 text-left font-semibold">Price</th>
                      <th className="px-6 py-4 text-left font-semibold">Requirements</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-fxg-gray">
                    {dungeonCarries.map((carry, index) => (
                      <tr key={index} className="hover:bg-fxg-gray/50 transition-colors">
                        <td className="px-6 py-4">{carry.floor}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded ${carry.modeColor}`}>
                            {carry.mode}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-fxg-purple font-semibold">{carry.price}</td>
                        <td className="px-6 py-4 text-gray-400">{carry.requirements}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Dungeon Terms */}
              <div className="bg-fxg-dark p-6 rounded-xl border border-yellow-500/30">
                <h4 className="text-lg font-semibold mb-4 text-yellow-400 flex items-center">
                  <Info className="mr-2" />
                  Dungeon Terms & Conditions
                </h4>
                <ul className="text-gray-400 space-y-2">
                  <li>• All carries are completed within 5 minutes</li>
                  <li>• You must meet the minimum requirements for each floor</li>
                  <li>• Payment is required upfront before the carry begins</li>
                  <li>• No refunds if you die during the carry - survival is your responsibility</li>
                </ul>
              </div>
            </div>
          )}

          {/* Slayer Carry Section */}
          {activeTab === 'slayer' && (
            <div className="space-y-8">
              <div className="bg-fxg-dark p-8 rounded-xl text-center">
                <Swords className="w-16 h-16 text-fxg-purple mx-auto mb-4" />
                <h4 className="text-xl font-semibold mb-4">Slayer Carries Coming Soon</h4>
                <p className="text-gray-400">
                  We're working on bringing you professional slayer carry services. 
                  Contact our support team for early access and pricing information.
                </p>
              </div>
            </div>
          )}

          {/* Important Notes */}
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <div className="bg-fxg-dark p-6 rounded-xl border border-blue-500/30">
              <h4 className="text-lg font-semibold mb-3 text-blue-400 flex items-center">
                <Info className="mr-2" />
                Bulk Discounts
              </h4>
              <p className="text-gray-400">
                Special pricing available for multiple high-tier carries. Contact support for details.
              </p>
            </div>
            <div className="bg-fxg-dark p-6 rounded-xl border border-green-500/30">
              <h4 className="text-lg font-semibold mb-3 text-green-400 flex items-center">
                <Headphones className="mr-2" />
                Custom Services
              </h4>
              <p className="text-gray-400">
                Need something not listed? Request custom carries via our support server.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
