import { useState } from 'react';
import './theme/components.css';
import './theme/phone.css';
import { APP_NAME } from './appName.js';
import { setVisitsOff, visitsOff } from './net/analytics.js';
import { PhoneShell } from './ui/PhoneShell.js';

/** What party.dillonco.de keeps. Change it with net/analytics.ts, or when the game keeps something new. */
export default function Privacy() {
  const [off, setOff] = useState(visitsOff);
  const [failed, setFailed] = useState(false);

  const toggle = () => {
    const saved = setVisitsOff(!off);
    setFailed(!saved);
    if (saved) setOff(!off);
  };

  return (
    <PhoneShell>
      <main className="sheet privacy-page">
        <header className="masthead">
          <p className="kicker">{APP_NAME}</p>
          <h1 className="deck-title">Privacy</h1>
        </header>
        <p>For party.dillonco.de. Last updated 27 December 2026.</p>
        <h2>When you play</h2>
        <p>
          You don’t need an account. The name you type and your answers go to our server and to the others in your game.
          Your browser remembers which player you are, so you can get back in. The presenter’s words, photos and clips stay
          on our server until they delete them.
        </p>
        <h2>Visit counting</h2>
        <p>We count visits to this website with Umami, an analytics tool we run ourselves on Kiteware, at analytics.kiteware.com. It sets no cookies and is not used for advertising.</p>
        <p>For each page you open it records the page’s address without anything after a “?” or “#”, the site you came from, your browser, operating system, device type, screen size and language, and the country, region and city your IP address suggests. The IP address itself is not saved. Visits are grouped with a code that changes every month, so we can’t tell who you are. The code in a game’s link is never sent.</p>
        <p>If your browser sends “Do Not Track” or Global Privacy Control, nothing is sent. You can also turn it off for this browser here:</p>
        <p>
          <button type="button" className="privacy-switch" onClick={toggle}>
            {off ? 'Turn on visit counting' : 'Turn off visit counting'}
          </button>
        </p>
        <p role="status">
          {failed ? 'Your browser is blocking storage, so this choice can’t be saved.' : off ? 'Visits from this browser are not counted.' : ''}
        </p>
        <h2>Who else is involved</h2>
        <p>
          Kiteware hosts the game and the visit counting. OpenFreeMap supplies the maps, Giphy the GIFs and YouTube the
          word clips on the TV. They see the IP address of the device that shows them. There are no ads, and we don’t sell
          your data.
        </p>
        <h2>Questions</h2>
        <p>
          Use the <a href="https://kiteware.com/invite">Kiteware contact form</a>.
        </p>
      </main>
    </PhoneShell>
  );
}
