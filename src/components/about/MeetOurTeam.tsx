import type { CSSProperties } from 'react';
import './MeetOurTeam.css';

/**
 * A square region of the original photo to show in the circle, in % of the photo:
 * `x` = left edge (of its width), `y` = top edge (of its height), `width` = size (of its width).
 * The region must lie inside the photo. The image keeps its natural proportions.
 */
export type PhotoCrop = { x: number; y: number; width: number };

export type TeamMember = {
  id: string;
  role: string;
  name?: string;
  photo?: { src: string; alt: string; crop?: PhotoCrop };
};

// Scale the photo so the region's width fills the circle, then shift it so the region's
// top-left corner sits at the circle's top-left (translate % is relative to the image itself).
function cropStyle({ x, y, width }: PhotoCrop): CSSProperties {
  return { width: `${10000 / width}%`, transform: `translate(${-x}%, ${-y}%)` };
}

type MeetOurTeamProps = {
  heading: string;
  members: readonly TeamMember[];
};

export default function MeetOurTeam({ heading, members }: MeetOurTeamProps) {
  return (
    <section id="team" className="team" aria-labelledby="team-heading">
      <div className="team__inner">
        <h2 id="team-heading" className="team__heading">
          {heading}
        </h2>

        <ul className="team__grid">
          {members.map((member) => (
            <li key={member.id} className="team__member">
              {member.photo ? (
                <div className="team__photo">
                  <img
                    src={member.photo.src}
                    alt={member.photo.alt}
                    className={`team__photo-img${member.photo.crop ? ' team__photo-img--cropped' : ''}`}
                    style={member.photo.crop && cropStyle(member.photo.crop)}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ) : (
                <div className="team__photo team__photo--placeholder" aria-hidden="true" />
              )}
              {member.name && <p className="team__name">{member.name}</p>}
              <p className="team__role">{member.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
