import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";

const links = [
  { name: "Instagram", url: "https://instagram.com/jesshoreshmusic", Icon: FaInstagram },
  { name: "TikTok", url: "https://tiktok.com/@jesshoreshmusic", Icon: FaTiktok },
  { name: "YouTube", url: "https://youtube.com/@jesshoreshmusic", Icon: FaYoutube },
];

export default function SocialLinks() {
  return (
    <div className="fixed top-[18px] absolute right-8 z-50 flex gap-8">
      {links.map(({ name, url, Icon }) => (
        <a
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          className="text-white drop-shadow-md  hover:text-[#FA8072] hover:border-[#FA8072] transition-colors duration-300"
        >
          <Icon size={22} />
        </a>
      ))}
    </div>
  );
}