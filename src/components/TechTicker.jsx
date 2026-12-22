import { techStack } from "../data/techStack";
import { TechIcon } from "./Icon";

const tickerItems = techStack.flatMap((group) => group.items);

export default function TechTicker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {[0, 1].map((copy) => (
          <div className="ticker__group" key={copy}>
            {tickerItems.map((item) => (
              <span className="ticker__item" key={`${copy}-${item.name}`}>
                <TechIcon name={item.icon} className="ticker__icon" />
                {item.name}
                <span className="ticker__star">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
