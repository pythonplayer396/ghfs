import { User } from "lucide-react";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

interface StaffMember {
  username: string;
  role: string;
  bio: string;
}

const staffMembers: StaffMember[] = [
  {
    username: "StaffMember#0001",
    role: "Administrator",
    bio: "Dedicated to making FxG the best gaming community experience."
  },
  {
    username: "ModeratorPro#0002",
    role: "Moderator",
    bio: "Ensuring fair play and community guidelines are maintained."
  },
  {
    username: "EventHost#0003",
    role: "Event Coordinator",
    bio: "Organizing amazing events and giveaways for our community."
  }
];

export default function StaffPage() {
  return (
    <div className="bg-hypixel-dark text-white font-inter antialiased min-h-screen">
      <Navigation />
      <main className="pt-16">
        <section className="py-20 bg-hypixel-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-hypixel-green to-hypixel-gold bg-clip-text text-transparent">
                Meet the Team
              </h1>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Our dedicated staff works tirelessly to create fun, fair, and engaging experiences for everyone in FxG.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {staffMembers.map((member, index) => (
                <div 
                  key={index}
                  className="bg-hypixel-gray rounded-xl p-6 border border-hypixel-green/20 hover:border-hypixel-green/40 transition-all duration-300 hover:transform hover:scale-105"
                >
                  <div className="text-center">
                    <div className="w-24 h-24 bg-hypixel-green/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <User className="text-hypixel-green text-2xl" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{member.username}</h3>
                    <div className="text-hypixel-gold font-medium mb-3">{member.role}</div>
                    <p className="text-gray-400 text-sm">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}