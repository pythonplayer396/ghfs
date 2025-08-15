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
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

export default function UpdatesPage() {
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
    // Normal Mode
    {
      floor: "Floor 4 – Thorn",
      mode: "Normal",
      completion: "500K",
      sGrade: "800K",
      sPlusGrade: "1.5M",
      modeColor: "bg-hypixel-green/20 text-hypixel-green"
    },
    {
      floor: "Floor 5 – Livid",
      mode: "Normal",
      completion: "400K",
      sGrade: "800K",
      sPlusGrade: "1.2M",
      modeColor: "bg-hypixel-green/20 text-hypixel-green"
    },
    {
      floor: "Floor 6 – Sadan",
      mode: "Normal",
      completion: "800K",
      sGrade: "1.6M",
      sPlusGrade: "2.2M",
      modeColor: "bg-hypixel-green/20 text-hypixel-green"
    },
    {
      floor: "Floor 7 – Maxor, Storm, Goldor, Necron",
      mode: "Normal",
      completion: "4M",
      sGrade: "8M",
      sPlusGrade: "10M",
      modeColor: "bg-hypixel-green/20 text-hypixel-green"
    },
    // Master Mode
    {
      floor: "Master Mode 1 – Bonzo",
      mode: "Master",
      completion: "300K",
      sGrade: "600K",
      sPlusGrade: "900K",
      modeColor: "bg-hypixel-orange/20 text-hypixel-orange"
    },
    {
      floor: "Master Mode 2 – Scarf",
      mode: "Master",
      completion: "400K",
      sGrade: "600K",
      sPlusGrade: "800K",
      modeColor: "bg-hypixel-orange/20 text-hypixel-orange"
    },
    {
      floor: "Master Mode 3 – The Professor",
      mode: "Master",
      completion: "500K",
      sGrade: "1M",
      sPlusGrade: "1.5M",
      modeColor: "bg-hypixel-orange/20 text-hypixel-orange"
    },
    {
      floor: "Master Mode 4 – Thorn",
      mode: "Master",
      completion: "1.5M",
      sGrade: "3.5M",
      sPlusGrade: "5M",
      modeColor: "bg-hypixel-orange/20 text-hypixel-orange"
    },
    {
      floor: "Master Mode 5 – Livid",
      mode: "Master",
      completion: "3M",
      sGrade: "5M",
      sPlusGrade: "6M",
      modeColor: "bg-hypixel-orange/20 text-hypixel-orange"
    },
    {
      floor: "Master Mode 6 – Sadan",
      mode: "Master",
      completion: "7M",
      sGrade: "10M",
      sPlusGrade: "12M",
      modeColor: "bg-hypixel-orange/20 text-hypixel-orange"
    },
    {
      floor: "Master Mode 7 – Maxor, Storm, Goldor, Necron, Apex Dragon, Flame Dragon, Ice Dragon, Power Dragon, Soul Dragon, The Wither King",
      mode: "Master",
      completion: "20M",
      sGrade: "30M",
      sPlusGrade: "40M",
      modeColor: "bg-hypixel-orange/20 text-hypixel-orange"
    }
  ];

  return (
    <div className="bg-hypixel-dark text-white font-inter antialiased min-h-screen">
      <Navigation />
      <main className="pt-16">
        <section className="py-20 bg-hypixel-gray">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-hypixel-green to-hypixel-gold bg-clip-text text-transparent">
                Latest Updates
              </h1>
              <p className="text-gray-400 text-lg">Stay up to date with our newest features and services</p>
            </div>

            {/* Booster Perks Section */}
            <div className="mb-20">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4 text-hypixel-green">Booster Perks</h2>
                <p className="text-gray-400 text-lg">Boosting FxG comes with premium benefits</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {boosterPerks.map((perk, index) => {
                  const IconComponent = perk.icon;
                  return (
                    <div 
                      key={index}
                      className="bg-hypixel-dark p-6 rounded-xl border border-hypixel-green/20 hover:border-hypixel-green/40 transition-all duration-300 hover:transform hover:scale-105"
                    >
                      <IconComponent className="text-hypixel-green text-2xl mb-3" />
                      <h4 className="text-lg font-semibold mb-2">{perk.title}</h4>
                      <p className="text-gray-400 text-sm">{perk.description}</p>
                    </div>
                  );
                })}
              </div>

              <div className="text-center">
                <button 
                  onClick={handleLearnMore}
                  className="bg-hypixel-green hover:bg-hypixel-green-light text-black transition-all duration-300 px-8 py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center mx-auto"
                >
                  <Info className="mr-2" />
                  Learn More
                </button>
              </div>
            </div>

            {/* Carry Services Section */}
            <div>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4 text-hypixel-green">Carry Services</h2>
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
                      ? 'bg-hypixel-green text-black' 
                      : 'bg-hypixel-gray-light text-gray-300 hover:bg-hypixel-green hover:text-black'
                  }`}
                >
                  <Castle className="mr-2" />
                  Dungeon Carries
                </button>
                <button 
                  onClick={() => setActiveTab('slayer')}
                  className={`px-6 py-3 rounded-lg font-medium flex items-center transition-colors ${
                    activeTab === 'slayer' 
                      ? 'bg-hypixel-green text-black' 
                      : 'bg-hypixel-gray-light text-gray-300 hover:bg-hypixel-green hover:text-black'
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
                    <table className="w-full bg-hypixel-dark rounded-xl overflow-hidden">
                      <thead className="bg-hypixel-green">
                        <tr>
                          <th className="px-6 py-4 text-left font-semibold text-black">Floor / Boss</th>
                          <th className="px-6 py-4 text-left font-semibold text-black">Mode</th>
                          <th className="px-6 py-4 text-left font-semibold text-black">Completion</th>
                          <th className="px-6 py-4 text-left font-semibold text-black">S Grade</th>
                          <th className="px-6 py-4 text-left font-semibold text-black">S+ Grade</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-hypixel-gray">
                        {dungeonCarries.map((carry, index) => (
                          <tr key={index} className="hover:bg-hypixel-gray/50 transition-colors">
                            <td className="px-6 py-4 text-sm">{carry.floor}</td>
                            <td className="px-6 py-4">
                              <span className={`px-2 py-1 rounded ${carry.modeColor}`}>
                                {carry.mode}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-hypixel-gold font-semibold">{carry.completion}</td>
                            <td className="px-6 py-4 text-hypixel-orange font-semibold">{carry.sGrade}</td>
                            <td className="px-6 py-4 text-hypixel-green font-semibold">{carry.sPlusGrade}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Dungeon Terms */}
                  <div className="bg-hypixel-dark p-6 rounded-xl border border-yellow-500/30">
                    <h4 className="text-lg font-semibold mb-4 text-yellow-400 flex items-center">
                      <Info className="mr-2" />
                      Dungeon Terms & Conditions
                    </h4>
                    <ul className="text-gray-400 space-y-2">
                      <li>• <strong>Completion:</strong> Basic dungeon clear with no grade guarantee</li>
                      <li>• <strong>S Grade:</strong> Guaranteed S rank completion with optimized strategy</li>
                      <li>• <strong>S+ Grade:</strong> Guaranteed S+ rank completion with maximum efficiency</li>
                      <li>• Payment is required upfront before the carry begins</li>
                      <li>• No refunds if you die during the carry - survival is your responsibility</li>
                      <li>• Higher grade carries include better loot chances and completion rewards</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Slayer Carry Section */}
              {activeTab === 'slayer' && (
                <div className="space-y-8">
                  {/* Zombie Slayer */}
                  <div className="bg-hypixel-dark p-6 rounded-xl border border-green-500/30">
                    <h4 className="text-xl font-semibold mb-4 text-green-400 flex items-center">
                      <Swords className="mr-2" />
                      Zombie Slayer – Revenant Horror
                    </h4>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-hypixel-gray p-4 rounded-lg text-center">
                        <div className="text-hypixel-gold font-semibold">Tier 3</div>
                        <div className="text-lg font-bold text-white">50K Coins Per</div>
                      </div>
                      <div className="bg-hypixel-gray p-4 rounded-lg text-center">
                        <div className="text-hypixel-gold font-semibold">Tier 4</div>
                        <div className="text-lg font-bold text-white">100K Coins Per</div>
                      </div>
                      <div className="bg-hypixel-gray p-4 rounded-lg text-center">
                        <div className="text-hypixel-gold font-semibold">Tier 5</div>
                        <div className="text-lg font-bold text-white">500K Coins Per</div>
                      </div>
                    </div>
                  </div>

                  {/* Spider Slayer */}
                  <div className="bg-hypixel-dark p-6 rounded-xl border border-purple-500/30">
                    <h4 className="text-xl font-semibold mb-4 text-purple-400 flex items-center">
                      <Swords className="mr-2" />
                      Spider Slayer – Tarantula Broodfather
                    </h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-hypixel-gray p-4 rounded-lg text-center">
                        <div className="text-hypixel-gold font-semibold">Tier 3</div>
                        <div className="text-lg font-bold text-white">100K Coins Per</div>
                      </div>
                      <div className="bg-hypixel-gray p-4 rounded-lg text-center">
                        <div className="text-hypixel-gold font-semibold">Tier 4</div>
                        <div className="text-lg font-bold text-white">200K Coins Per</div>
                      </div>
                    </div>
                  </div>

                  {/* Wolf Slayer */}
                  <div className="bg-hypixel-dark p-6 rounded-xl border border-blue-500/30">
                    <h4 className="text-xl font-semibold mb-4 text-blue-400 flex items-center">
                      <Swords className="mr-2" />
                      Wolf Slayer – Sven Packmaster
                    </h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-hypixel-gray p-4 rounded-lg text-center">
                        <div className="text-hypixel-gold font-semibold">Tier 3</div>
                        <div className="text-lg font-bold text-white">50K Coins Per</div>
                      </div>
                      <div className="bg-hypixel-gray p-4 rounded-lg text-center">
                        <div className="text-hypixel-gold font-semibold">Tier 4</div>
                        <div className="text-lg font-bold text-white">100K Coins Per</div>
                      </div>
                    </div>
                  </div>

                  {/* Enderman Slayer */}
                  <div className="bg-hypixel-dark p-6 rounded-xl border border-pink-500/30">
                    <h4 className="text-xl font-semibold mb-4 text-pink-400 flex items-center">
                      <Swords className="mr-2" />
                      Enderman Slayer – Voidgloom Seraph
                    </h4>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-hypixel-gray p-4 rounded-lg text-center">
                        <div className="text-hypixel-gold font-semibold">Tier 2</div>
                        <div className="text-lg font-bold text-white">100K Coins Per</div>
                      </div>
                      <div className="bg-hypixel-gray p-4 rounded-lg text-center">
                        <div className="text-hypixel-gold font-semibold">Tier 3</div>
                        <div className="text-lg font-bold text-white">500K Coins Per</div>
                      </div>
                      <div className="bg-hypixel-gray p-4 rounded-lg text-center">
                        <div className="text-hypixel-gold font-semibold">Tier 4</div>
                        <div className="text-lg font-bold text-white">1M Coins Per</div>
                      </div>
                    </div>
                  </div>

                  {/* Blaze Slayer */}
                  <div className="bg-hypixel-dark p-6 rounded-xl border border-red-500/30">
                    <h4 className="text-xl font-semibold mb-4 text-red-400 flex items-center">
                      <Swords className="mr-2" />
                      Blaze Slayer – Inferno Demonlord
                    </h4>
                    <div className="grid md:grid-cols-4 gap-4">
                      <div className="bg-hypixel-gray p-4 rounded-lg text-center">
                        <div className="text-hypixel-gold font-semibold">Tier 1</div>
                        <div className="text-lg font-bold text-white">500K Coins Per</div>
                      </div>
                      <div className="bg-hypixel-gray p-4 rounded-lg text-center">
                        <div className="text-hypixel-gold font-semibold">Tier 2</div>
                        <div className="text-lg font-bold text-white">1M Coins Per</div>
                      </div>
                      <div className="bg-hypixel-gray p-4 rounded-lg text-center">
                        <div className="text-hypixel-gold font-semibold">Tier 3</div>
                        <div className="text-lg font-bold text-white">2M Coins Per</div>
                      </div>
                      <div className="bg-hypixel-gray p-4 rounded-lg text-center">
                        <div className="text-hypixel-gold font-semibold">Tier 4</div>
                        <div className="text-lg font-bold text-white">5M Coins Per</div>
                      </div>
                    </div>
                  </div>

                  {/* Slayer Terms */}
                  <div className="bg-hypixel-dark p-6 rounded-xl border border-yellow-500/30">
                    <h4 className="text-lg font-semibold mb-4 text-yellow-400 flex items-center">
                      <Info className="mr-2" />
                      Slayer Terms & Conditions
                    </h4>
                    <ul className="text-gray-400 space-y-2">
                      <li>• All slayer carries are completed by experienced players</li>
                      <li>• You must have the required slayer level to spawn the boss</li>
                      <li>• Payment is required upfront before the carry begins</li>
                      <li>• Prices are per boss kill - bulk discounts available for 10+ kills</li>
                      <li>• No refunds if you die during the carry - survival is your responsibility</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Important Notes */}
              <div className="mt-12 grid md:grid-cols-2 gap-6">
                <div className="bg-hypixel-dark p-6 rounded-xl border border-blue-500/30">
                  <h4 className="text-lg font-semibold mb-3 text-blue-400 flex items-center">
                    <Info className="mr-2" />
                    Bulk Discounts
                  </h4>
                  <p className="text-gray-400">
                    Special pricing available for multiple high-tier carries. Contact support for details.
                  </p>
                </div>
                <div className="bg-hypixel-dark p-6 rounded-xl border border-green-500/30">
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
      </main>
      <Footer />
    </div>
  );
}