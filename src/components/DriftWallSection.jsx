import DriftWall from "./DriftWall";
import "./DriftWallSection.css";
const items = [
  {
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600&q=85",
    title: "Building Ideas",
  },
  {
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&q=85",
    title: "Focused Work",
  },
  {
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1600&q=85",
    title: "Writing Code",
  },
  {
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1600&q=85",
    title: "Creative Workspace",
  },
  {
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1600&q=85",
    title: "Finding Inspiration",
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