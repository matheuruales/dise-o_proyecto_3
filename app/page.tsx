

import { EventCard } from "./EventCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F4F6FB] flex flex-col items-center py-16 px-2">
      <div className="w-full max-w-2xl">
        <h1 className="text-3xl font-bold mb-8 text-[#232946] font-heading">Events</h1>
        <div className="flex flex-col gap-6">
          <EventCard
            dateLabel="TODAY"
            time="17:00"
            title="Bergen International Film Festival"
            description="Films from all over the world gather all film enthusiasts for unique moments at the Bergen International Film Festival."
            bgColor="bg-white"
            dateColor="text-[#232946]"
            dateBoxBg="bg-[#E4E7F5]"
          />
          <EventCard
            dateLabel="22 - 31 OCT"
            time="10:00"
            title="Wool week"
            description="ULLVEKA 2021 will be held for the eighth time in the period 22 - 31 October 2021, and will take place in the entire Bergen region."
            bgColor="bg-white"
            dateColor="text-[#232946]"
            dateBoxBg="bg-[#F6EAF6]"
            buttonStyle="ml-4 text-white bg-black rounded-full px-5 py-2 font-medium whitespace-nowrap flex items-center gap-2"
          />
          <EventCard
            dateLabel="22 - 31 OCT"
            time="19:00"
            title="Light park at Bergenhus Fortress"
            description="LUMAGICA - a magical experience for young and old at Bergenhus Fortress, 12 November to 19 December 2021."
            bgColor="bg-white"
            dateColor="text-[#232946]"
            dateBoxBg="bg-[#F9E7E7]"
          />
          <EventCard
            dateLabel="13 - 31 DEC"
            time="10:00"
            title="Gingerbread City 2021"
            description="The world's largest Gingerbread Town can be found in the Xhibition shopping center, right in the center of Bergen"
            bgColor="bg-white"
            dateColor="text-[#232946]"
            dateBoxBg="bg-[#E7F9E7]"
          />
        </div>
      </div>
    </div>
  );
}
