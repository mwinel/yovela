import PhotoGallerySection from "../ui/photo-gallery-section";

const photos = [
  { src: "/learning/activities/church-band-casual.jpg", alt: "Students in casual wear rehearsing together in a church worship band" },
  { src: "/learning/activities/robotics.jpg", alt: "Three students in casual wear tinkering with robots at a shared table" },
  { src: "/learning/activities/football.jpg", alt: "Students playing football on a school field" },
  { src: "/learning/activities/worship-music-casual.jpg", alt: "Students in casual wear playing keyboard and bass guitar in a church band" },
  { src: "/learning/activities/basketball-casual-spectators.jpg", alt: "Students playing basketball while spectators in casual clothes watch from the sidelines" },
  { src: "/learning/activities/netball.jpg", alt: "Students passing the ball during a netball game" },
  { src: "/learning/activities/athletics.jpg", alt: "Students taking part in an athletics race" },
];

export default function ActivitiesSection() {
  return (
    <PhotoGallerySection
      photos={photos}
      id="activities"
      accent="Beyond"
      title="the classroom"
      description="Room to discover new talents, build friendships, and grow in confidence through music, worship, robotics, and sport."
      buttonLabel="Explore activities"
      backgroundImage="/learning/activities/church-band-casual.jpg"
    />
  );
}
