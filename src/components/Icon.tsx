// Shared icon set (Phosphor Icons, MIT licence, https://phosphoricons.com).
// Used everywhere the sites used to show emoji. Duotone weight picks up the
// current text colour, so icons follow each site's accent.
import {
  Backpack,
  Bank,
  CaretDoubleDown,
  Coffee,
  Briefcase,
  Lightbulb,
  LinkedinLogo,
  GithubLogo,
  Phone,
  EnvelopeSimple,
  Notebook,
  ChartBar,
  Drop,
  Barbell,
  ChatCircleText,
  Check,
  Desktop,
  Flask,
  GlobeHemisphereEast,
  GraduationCap,
  HandHeart,
  Lightning,
  LockSimple,
  Medal,
  Mountains,
  PenNib,
  PingPong,
  RocketLaunch,
  Sparkle,
  Trophy,

} from "@phosphor-icons/react/dist/ssr";

const MAP = {
  belt: Barbell,
  mountain: Mountains,
  pen: PenNib,
  pingpong: PingPong,
  chat: ChatCircleText,
  check: Check,
  lock: LockSimple,
  thanks: HandHeart,
  sparkle: Sparkle,
  school: Backpack,
  laptop: Desktop,
  globe: GlobeHemisphereEast,
  bank: Bank,
  rocket: RocketLaunch,
  grad: GraduationCap,
  lab: Flask,
  bolt: Lightning,
  trophy: Trophy,
  medal: Medal,
  chart: ChartBar,
  down: CaretDoubleDown,
  coffee: Coffee,
  briefcase: Briefcase,
  idea: Lightbulb,
  linkedin: LinkedinLogo,
  github: GithubLogo,
  phone: Phone,
  mail: EnvelopeSimple,
  blog: Notebook,
  drop: Drop,
} as const;

export type IconName = keyof typeof MAP;

export default function Icon({
  name,
  size = 28,
  weight = "duotone",
  className,
}: {
  name: string;
  size?: number;
  weight?: "thin" | "light" | "regular" | "bold" | "fill" | "duotone";
  className?: string;
}) {
  const C = MAP[name as IconName] ?? Sparkle;
  return <C size={size} weight={weight} className={className} aria-hidden />;
}
