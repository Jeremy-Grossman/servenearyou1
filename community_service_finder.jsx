import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Search } from "lucide-react";
import { motion } from "framer-motion";

export default function CommunityServiceFinder() {
  const [location, setLocation] = useState("");
  const [orgs, setOrgs] = useState([]);

  useEffect(() => {
    if (location.length > 2) {
      // Simulate fetch from backend or API
      const dummyOrgs = [
        { name: "Helping Hands", category: "Food Bank", distance: "2.4 miles" },
        { name: "Green Earth", category: "Environmental", distance: "1.1 miles" },
        { name: "Youth Mentors", category: "Education", distance: "3.3 miles" },
      ];
      setOrgs(dummyOrgs);
    } else {
      setOrgs([]);
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-center">Find Community Service Near You</h1>
        <div className="flex items-center gap-2 mb-6">
          <MapPin className="text-gray-500" />
          <Input
            placeholder="Enter your city or zip code"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        {orgs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {orgs.map((org, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="rounded-2xl shadow p-4">
                  <CardContent>
                    <h2 className="text-xl font-semibold">{org.name}</h2>
                    <p className="text-gray-600">Category: {org.category}</p>
                    <p className="text-sm text-gray-500">Distance: {org.distance}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : location.length > 2 ? (
          <p className="text-gray-500 text-center">No organizations found near "{location}".</p>
        ) : null}
      </div>
    </div>
  );
}
