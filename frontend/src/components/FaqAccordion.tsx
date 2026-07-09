import { useState } from 'react';
import { Plus, X } from 'lucide-react';

const faqs = [
  {
    question: 'What is this project?',
    answer:
      'This is a personal Netflix-clone learning project built with React, Node.js, Express, MongoDB, and a C# recommendation service. It is not affiliated with the real Netflix.',
  },
  {
    question: 'Where can I watch?',
    answer:
      'This demo runs locally in your browser. Movie data and trailers come from The Movie Database (TMDB).',
  },
  {
    question: 'How do I cancel?',
    answer: 'There is no subscription here — this is a free portfolio demo, not a real service.',
  },
  {
    question: 'What can I watch?',
    answer:
      'Browse popular titles, search by name, and build a personal watchlist, complete with genre-based recommendations.',
  },
];

const FaqAccordion = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="px-4 md:px-12 py-12 bg-black">
      <h2 className="text-white text-2xl md:text-3xl font-bold mb-8">
        Frequently Asked Questions
      </h2>

      <div className="flex flex-col gap-0.5 max-w-6xl">
        {faqs.map((faq, index) => (
          <div key={faq.question}>
            <button
              onClick={() => toggle(index)}
              className="w-full flex items-center justify-between bg-neutral-800 hover:bg-neutral-700 text-white text-lg md:text-2xl font-normal px-6 py-5 transition text-left"
            >
              {faq.question}
              {openIndex === index ? <X size={24} /> : <Plus size={24} />}
            </button>
            {openIndex === index && (
              <div className="bg-neutral-800 text-white text-base md:text-xl px-6 py-6 -mt-0.5">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FaqAccordion;