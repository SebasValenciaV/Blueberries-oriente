import { motion } from 'motion/react';
import { Instagram, ExternalLink } from 'lucide-react';

export default function Social() {
  const instagramUrl = "https://www.instagram.com/blueberriesoriente?igsh=aTJkaXhyYWdkMG91";

  const posts = [
    { id: 1, url: "https://picsum.photos/seed/insta1/400/400" },
    { id: 2, url: "https://picsum.photos/seed/insta2/400/400" },
    { id: 3, url: "https://picsum.photos/seed/insta3/400/400" },
    { id: 4, url: "https://picsum.photos/seed/insta4/400/400" },
  ];

  return (
    <section className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-leaf font-bold tracking-wider uppercase text-sm mb-4">Síguenos</h2>
            <h3 className="text-4xl font-bold">Nuestra Comunidad en Instagram</h3>
          </div>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex items-center gap-2"
          >
            <Instagram size={20} /> @blueberriesoriente <ExternalLink size={16} />
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {posts.map((post) => (
            <motion.a
              key={post.id}
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 0.98 }}
              className="relative group aspect-square overflow-hidden rounded-2xl"
            >
              <img
                src={post.url}
                alt="Instagram post"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-blueberry/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram size={32} className="text-white" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
