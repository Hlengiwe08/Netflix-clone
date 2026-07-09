import { Tv, Download, Smartphone, Users } from 'lucide-react';

const reasons = [
  {
    icon: Tv,
    title: 'Enjoy on your TV',
    description: 'Watch on Smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.',
  },
  {
    icon: Download,
    title: 'Download your shows to watch offline',
    description: 'Save your favourites easily and always have something to watch.',
  },
  {
    icon: Smartphone,
    title: 'Watch everywhere',
    description: 'Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.',
  },
  {
    icon: Users,
    title: 'Create profiles for kids',
    description: 'Send kids on adventures with their favourite characters, free with your membership.',
  },
];

const ReasonsToJoin = () => {
  return (
    <section className="px-4 md:px-12 py-12 bg-black">
      <h2 className="text-white text-2xl md:text-3xl font-bold mb-8">More Reasons to Join</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {reasons.map((reason) => {
          const Icon = reason.icon;
          return (
            <div
              key={reason.title}
              className="bg-neutral-900 rounded-md p-6 flex flex-col justify-between min-h-[280px]"
            >
              <div>
                <h3 className="text-white text-xl md:text-2xl font-semibold mb-3">
                  {reason.title}
                </h3>
                <p className="text-neutral-300 text-sm md:text-base">{reason.description}</p>
              </div>
              <Icon size={40} className="text-red-500 mt-6" />
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ReasonsToJoin;