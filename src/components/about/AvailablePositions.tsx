import './AvailablePositions.css';

type AvailablePositionsProps = {
  heading: string;
  /** Shown in place of a list of roles. */
  message: string;
};

// TODO(sanity): Render open roles here when there are any; show `message` when the list is empty.
export default function AvailablePositions({ heading, message }: AvailablePositionsProps) {
  return (
    <section id="positions" className="positions" aria-labelledby="positions-heading">
      <div className="positions__inner">
        <h2 id="positions-heading" className="positions__heading">
          {heading}
        </h2>
        <p className="positions__message">{message}</p>
      </div>
    </section>
  );
}
