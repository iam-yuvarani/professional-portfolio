import DriftWall from "./DriftWall";
import "./DriftWallSection.css";

const items = [
  {
    image: "https://picsum.photos/id/1015/600/400",
    title: "Creative Design",
  },
  {
    image: "https://picsum.photos/id/1025/600/400",
    title: "Modern Development",
  },
  {
    image: "https://picsum.photos/id/1039/600/400",
    title: "Digital Experiences",
  },
  {
    image: "https://picsum.photos/id/1043/600/400",
    title: "Responsive Web",
  },
  {
    image: "https://picsum.photos/id/1044/600/400",
    title: "Smooth Interactions",
  },
  {
    image: "https://picsum.photos/id/1050/600/400",
    title: "Creative Solutions",
  },
];

const DriftWallSection = () => {
  return (
    <section className="drift-wall-section">

      {/* CENTER TEXT */}
      <div className="drift-wall-content">
        <h2>DESIGN, BUILD, CREATE</h2>

       
      </div>

      {/* DRIFTING WALL */}
      <div className="drift-wall-background">
        <DriftWall
          items={items}
          columns={5}
          tileWidth={200}
          tileHeight={132}
          gap={18}
          tilt={16}
          turn={-14}
          perspective={1200}
          depth={120}
          speed={42}
          direction="up"
          variance={0.45}
          parallax={0.6}
          lift={64}
          fade={0.6}
          dim={0.55}
          overlayColor="#060010"
          radius={14}
          roll={0}
          pauseOnHover={false}
          grayscale={false}
        />
      </div>

    </section>
  );
};

export default DriftWallSection;