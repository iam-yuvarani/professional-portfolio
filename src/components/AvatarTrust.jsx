import "./AvatarTrust.css";

const AVATARS = [
  {
    src: "https://pbs.twimg.com/profile_images/1948770261848756224/oPwqXMD6_400x400.jpg",
    fallback: "SK",
  },
  {
    src: "https://pbs.twimg.com/profile_images/1593304942210478080/TUYae5z7_400x400.jpg",
    fallback: "CN",
  },
  {
    src: "https://pbs.twimg.com/profile_images/1677042510839857154/Kq4tpySA_400x400.jpg",
    fallback: "AW",
  },
  {
    src: "https://pbs.twimg.com/profile_images/1783856060249595904/8TfcCN0r_400x400.jpg",
    fallback: "GR",
  },
  {
    src: "https://pbs.twimg.com/profile_images/1534700564810018816/anAuSfkp_400x400.jpg",
    fallback: "JH",
  },
  {
    src: "https://pbs.twimg.com/profile_images/1927474594102784000/Al0g-I6o_400x400.jpg",
    fallback: "YR",
  },
];

function AvatarTrust() {
  return (
    <section className="avatar-trust-section">

      {/* ================================
          AVATAR GROUP
      ================================= */}

      <div className="avatar-trust-group">

        {AVATARS.map((avatar, index) => (
          <div
            className="avatar-item"
            key={index}
          >
            <img
              src={avatar.src}
              alt={avatar.fallback}
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.nextElementSibling.style.display = "flex";
              }}
            />

            <span className="avatar-fallback">
              {avatar.fallback}
            </span>
          </div>
        ))}

      </div>


      {/* ================================
          CONTENT
      ================================= */}

      <div className="avatar-trust-content">

        <p>
          Creating with purpose. Building with code.
        </p>

      </div>

    </section>
  );
}

export default AvatarTrust;