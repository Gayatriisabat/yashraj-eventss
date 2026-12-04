import {
  CalendarCheck,
  CalendarDays,
  ClipboardList,
  Gift,
  Handshake,
  HeartHandshake,
  MapPin,
  Palette,
  UsersRound,
} from "lucide-react"

export const SERVICES = [
  {
    slug: "wedding-planning", title: "Pre-wedding Planning", shortTitle: "Planning",
    icon: CalendarDays,
    description: "A thoughtful plan for the celebration ahead, shaped around your vision, priorities and traditions.",
    offerings: ["Personalised planning", "Celebration concepts", "Timelines and schedules"],
  },
  {
    slug: "vendor-management", title: "Vendor Management", shortTitle: "Vendors",
    icon: Handshake,
    description: "We bring the right people together and coordinate the many moving parts of your wedding.",
    offerings: ["Vendor coordination", "Planning and communication", "Keeping every detail on track"],
  },
  {
    slug: "design-decor", title: "Design & Decor", shortTitle: "Design",
    icon: Palette,
    description: "Creative concepts and meaningful details that bring your celebration to life in a way that feels distinctly yours.",
    offerings: ["Creative event concepts", "Décor and styling", "A personalised look and feel"],
  },
  {
    slug: "guest-hospitality", title: "Guest & Hospitality Management", shortTitle: "Hospitality",
    icon: UsersRound,
    description: "A warm, considered experience for the people sharing your most important moments.",
    offerings: ["Guest coordination", "Hospitality planning", "Welcoming arrivals"],
  },
  {
    slug: "event-coordination", title: "Event Coordination", shortTitle: "Coordination",
    icon: ClipboardList,
    description: "From schedules to suppliers, we bring each element together for a seamless celebration.",
    offerings: ["Schedule coordination", "Vendor communication", "Event flow"],
  },
  {
    slug: "bride-groom-assistance", title: "Bride & Groom Assistance", shortTitle: "Couple care",
    icon: HeartHandshake,
    description: "Thoughtful support for the couple, so you can be present and enjoy every moment.",
    offerings: ["Personalised assistance", "Coordinating key moments", "Support throughout the celebration"],
  },
  {
    slug: "destination-events", title: "Destination Wedding Services", shortTitle: "Destinations",
    icon: MapPin,
    description: "A beautiful change of scenery with the details carefully coordinated wherever your story takes you.",
    offerings: ["Destination planning", "Guest and vendor coordination", "Multi-day celebration schedules"],
  },
  {
    slug: "on-the-day-management", title: "On-the-day Management", shortTitle: "Wedding day",
    icon: CalendarCheck,
    description: "Calm, attentive management on the day, bringing the plan together while you enjoy the celebration.",
    offerings: ["On-site coordination", "Schedule management", "A seamless celebration"],
  },
  {
    slug: "post-wedding-services", title: "Post-wedding Services", shortTitle: "After the celebration",
    icon: Gift,
    description: "Our care continues beyond the final celebration, helping bring the remaining details together.",
    offerings: ["Post-wedding coordination", "Follow-up on remaining details", "A thoughtful finish"],
  },
]
