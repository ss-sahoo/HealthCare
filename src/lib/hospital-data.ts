import { Heart, Brain, Baby, Bone, Stethoscope, Eye, type LucideIcon } from "lucide-react";
import doc1 from "@/assets/doctor-1.jpg";
import doc2 from "@/assets/doctor-2.jpg";
import doc3 from "@/assets/doctor-3.jpg";
import doc4 from "@/assets/doctor-4.jpg";

export type Specialty = { icon: LucideIcon; name: string; desc: string };
export const specialties: Specialty[] = [
  { icon: Heart, name: "Cardiology", desc: "Comprehensive heart care, from prevention to advanced interventional procedures." },
  { icon: Brain, name: "Neurology", desc: "Stroke, epilepsy and neurosurgery with a dedicated 24/7 neuro-ICU." },
  { icon: Baby, name: "Pediatrics", desc: "Warm, family-centered care for newborns through adolescence." },
  { icon: Bone, name: "Orthopedics", desc: "Joint replacement, sports medicine and complex trauma reconstruction." },
  { icon: Stethoscope, name: "Internal Medicine", desc: "Preventive and long-term care built around your history and lifestyle." },
  { icon: Eye, name: "Ophthalmology", desc: "Vision correction, cataract surgery and retinal disease management." },
];

export type Doctor = { name: string; role: string; years: string; img: string; bio: string };
export const doctors: Doctor[] = [
  { name: "Dr. Amelia Hart",   role: "Chief of Cardiology",         years: "18 yrs", img: doc1, bio: "Board-certified cardiologist specializing in preventive heart care and complex valve disease." },
  { name: "Dr. Julian Reyes",  role: "Neurosurgeon",                years: "22 yrs", img: doc2, bio: "Leads Meridian's minimally-invasive spine and brain tumor program." },
  { name: "Dr. Priya Anand",   role: "Interventional Cardiologist", years: "12 yrs", img: doc3, bio: "Focus on structural heart interventions and women's cardiac health." },
  { name: "Dr. Marcus Okafor", role: "Head of Neurology",           years: "20 yrs", img: doc4, bio: "Recognized for stroke rehabilitation and epilepsy management." },
];

export const hospital = {
  name: "Meridian General Hospital",
  address: "1420 Cedarwood Avenue, Portland, OR 97205",
  phone: "+1 (503) 555-0140",
  emergency: "+1 (800) 555-1234",
  email: "care@meridian-hospital.com",
  hours: "Emergency room open 24 hours · 7 days a week",
  lat: 45.5235,
  lng: -122.681,
};
