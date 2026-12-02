// Shared doctor portrait mapping used by both Home and Find Doctors pages.
// Uploaded doctor photos take priority over the demo portraits.
const DEMO_DOCTOR_PHOTOS = {
  "dr. asha rao": "/images/doctors/doctor-01.jpg",
  "dr. meera nair": "/images/doctors/doctor-02.jpg",
  "dr. kavya iyer": "/images/doctors/doctor-03.jpg",
  "dr. rohan mehta": "/images/doctors/doctor-04.jpg",
  "dr. anil kulkarni": "/images/doctors/doctor-05.jpg",
  "dr. arjun sharma": "/images/doctors/doctor-06.jpg",
  "dr. priya nair": "/images/doctors/doctor-07.jpg",
  "dr. rahul mehta": "/images/doctors/doctor-08.jpg",
  "dr. sneha": "/images/doctors/doctor-09.jpg",
  "dr. kiran": "/images/doctors/doctor-10.jpg",
  "dr. neha": "/images/doctors/doctor-11.jpg",
  "dr. vikram": "/images/doctors/doctor-12.jpg",
  "dr. ananya": "/images/doctors/doctor-13.jpg",
  "dr. sanjay": "/images/doctors/doctor-14.jpg",
  "dr. sana": "/images/doctors/doctor-15.jpg",
  "dr. amit": "/images/doctors/doctor-16.jpg",
  "dr. suresh": "/images/doctors/doctor-17.jpg",
  "dr. pooja": "/images/doctors/doctor-18.jpg",
  "dr. ramesh": "/images/doctors/doctor-19.jpg",
};

const FIRST_NAME_PHOTOS = {
  asha: "/images/doctors/doctor-01.jpg",
  meera: "/images/doctors/doctor-02.jpg",
  kavya: "/images/doctors/doctor-03.jpg",
  rohan: "/images/doctors/doctor-04.jpg",
  anil: "/images/doctors/doctor-05.jpg",
  arjun: "/images/doctors/doctor-06.jpg",
  priya: "/images/doctors/doctor-07.jpg",
  rahul: "/images/doctors/doctor-08.jpg",
  sneha: "/images/doctors/doctor-09.jpg",
  kiran: "/images/doctors/doctor-10.jpg",
  neha: "/images/doctors/doctor-11.jpg",
  vikram: "/images/doctors/doctor-12.jpg",
  ananya: "/images/doctors/doctor-13.jpg",
  sanjay: "/images/doctors/doctor-14.jpg",
  sana: "/images/doctors/doctor-15.jpg",
  amit: "/images/doctors/doctor-16.jpg",
  suresh: "/images/doctors/doctor-17.jpg",
  pooja: "/images/doctors/doctor-18.jpg",
  ramesh: "/images/doctors/doctor-19.jpg",
};

export function doctorImageFor(doctor) {
  const uploadedPhoto = doctor?.profilePhoto || doctor?.photoUrl || doctor?.avatarUrl;
  if (uploadedPhoto) return uploadedPhoto;

  const normalizedName = String(doctor?.name || "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
  if (DEMO_DOCTOR_PHOTOS[normalizedName]) return DEMO_DOCTOR_PHOTOS[normalizedName];

  const firstName = normalizedName.replace(/^dr\.?\s*/, "").split(" ")[0];
  return FIRST_NAME_PHOTOS[firstName] || null;
}
