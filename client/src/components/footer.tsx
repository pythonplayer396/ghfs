import { Gamepad } from "lucide-react";
import { FaDiscord, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer() {
  const handleSocialClick = (platform: string) => {
    // TODO: Implement actual social media links
    window.open("#", "_blank");
  };

  return (
    <footer className="bg-hypixel-darker py-12 border-t border-hypixel-green/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Gamepad className="text-hypixel-green text-2xl" />
            <span className="text-xl font-bold text-white">Fakepixel Giveaways</span>
          </div>
          <p className="text-gray-400 mb-6">Part of the Fakepixel network - Creating amazing gaming experiences</p>
          
          <div className="flex justify-center space-x-6 mb-6">
            <button 
              onClick={() => handleSocialClick('discord')}
              className="text-gray-400 hover:text-hypixel-green transition-colors"
            >
              <FaDiscord className="text-2xl" />
            </button>
            <button 
              onClick={() => handleSocialClick('twitter')}
              className="text-gray-400 hover:text-hypixel-orange transition-colors"
            >
              <FaTwitter className="text-2xl" />
            </button>
            <button 
              onClick={() => handleSocialClick('youtube')}
              className="text-gray-400 hover:text-hypixel-gold transition-colors"
            >
              <FaYoutube className="text-2xl" />
            </button>
          </div>

          <div className="border-t border-hypixel-green/20 pt-6">
            <p className="text-gray-500 text-sm">&copy; 2025 Fakepixel Giveaways. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
