import { useEffect } from 'react';
import ghost from './pics/ghost.svg';
import meeting from './pics/mafia-meeting.webp';
import chat from './pics/mafia-chat.webp';
import votes from './pics/mafia-votes.webp';
import turn from './pics/whoami-turn.webp';
import names from './pics/whoami-names.webp';
import card from './pics/spy-card.webp';
import clue from './pics/spy-clue.webp';
import caught from './pics/spy-end.webp';

const faces = import.meta.glob('./pics/face*.webp', { eager: true, import: 'default' });
const Face = ({ n, size = 240, ...rest }) => (
  <img src={faces[`./pics/face${n}.webp`]} width={size} height={size} alt="" {...rest} />
);
const Phone = (props) => <img className="phone" width="420" height="933" {...props} />;

const steps = [
  ['Turn on a hotspot', 'One of you shares a hotspot, or you all use the same Wi-Fi.'],
  ['Make a room', 'That phone picks a game and taps Create room.'],
  ['Everybody joins', 'The others see the room and tap it. No codes to type.'],
];

const about = `Version ${APP.version}, ${APP.mb} MB`; // APP: see vite.config.js
const download = <p><a className="button" href={APP.file} download>Download for Android</a></p>;

export default function App() {
  // The browser looks for the #part of a link before React has drawn it.
  useEffect(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="wrap top">
        <a className="brand" href="./"><img src={ghost} alt="" width="46" height="46" /> FunX</a>
        <nav aria-label="On this page">
          <a href="#how">How it works</a>
          <a href="#games">Games</a>
          <a href="#download">Download</a>
        </nav>
      </header>

      <main>
        <div className="wrap hero">
          <div>
            <h1 id="main" tabIndex={-1}>Party games for friends in one room</h1>
            <p className="lede">
              One phone makes the room, the others join over its hotspot. No internet needed to play.
            </p>
            {download}
            <p className="small">{about}, Android 7 or newer<br />Free. No ads, no account.</p>
          </div>
          <div className="ring">
            <Phone src={meeting} fetchPriority="high" alt="Six friends vote in a game of Mafia in FunX" />
            {[0, 1, 2, 3, 4, 6, 8, 11].map((n) => <Face key={n} n={n} className="face" />)}
          </div>
        </div>

        <section id="how" className="sky">
          <div className="wrap">
            <h2>Ready in a minute</h2>
            <ol className="steps">
              {steps.map(([title, text]) => (
                <li className="card" key={title}><h3>{title}</h3><p>{text}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section id="games" className="night">
          <div className="wrap game">
            <div>
              <h2>Mafia</h2>
              <p className="players">4 to 12 players</p>
              <p>
                Somebody in the room is lying. At night the Mafia picks a player. By day you meet, talk, accuse
                and vote.
              </p>
              <p>The phone deals the roles and runs the night, so nobody has to sit out.</p>
            </div>
            <div className="shots">
              <Phone src={meeting} loading="lazy" alt="The meeting: tap a player to vote for them" />
              <Phone src={chat} loading="lazy" alt="The chat: Meera says that Zoe is Mafia" />
              <Phone src={votes} loading="lazy" alt="The votes: Zoe is out, and was the Mafia" />
            </div>
          </div>
        </section>

        <section className="green">
          <div className="wrap game flip">
            <div>
              <h2>Who Am I</h2>
              <p className="players">3 to 12 players</p>
              <p>
                Your friends give you a name, and everybody can see it but you. Ask yes or no questions until you
                know who you are.
              </p>
              <p>Pick a famous name, or write your own and add a photo.</p>
            </div>
            <div className="shots">
              <Phone src={turn} loading="lazy" alt="Your turn: ask one yes or no question" />
              <Phone src={names} loading="lazy" alt="Everybody's name is shown, except your own" />
            </div>
          </div>
        </section>

        <section className="pink">
          <div className="wrap game">
            <div>
              <h2>Spy</h2>
              <p className="players">3 to 12 players</p>
              <p>
                Everybody gets the same secret word, except the spy. Say one word about it each, then vote: who is
                making it up?
              </p>
              <p>Only one phone? Play on that one and pass it around.</p>
            </div>
            <div className="shots">
              <Phone src={card} loading="lazy" alt="The card of the spy: you only know the topic, sea animals" />
              <Phone src={clue} loading="lazy" alt="Meera's turn: the word is wet" />
              <Phone src={caught} loading="lazy" alt="The end: Meera was the spy, and the word was Dolphin" />
            </div>
          </div>
        </section>

        <section className="yellow">
          <div className="wrap missing">
            <div className="faces">
              {[2, 5, 8].map((n) => <Face key={n} n={n} size={88} loading="lazy" />)}
            </div>
            <div>
              <h2>Friends missing?</h2>
              <p>
                Add computer players. They lie, guess and vote like the rest of you. In Mafia and Who Am I you
                choose how good they are. You can even play alone.
              </p>
            </div>
          </div>
        </section>

        <section id="download" className="white">
          <div className="wrap get">
            <div>
              <h2>Get FunX</h2>
              <p>Everybody who plays needs it on their own phone. Only Spy can also be played on one.</p>
              {download}
              <p className="small">{about}</p>
            </div>
            <div className="card">
              <h3>How to install</h3>
              <ol>
                <li>Download the file on your phone and open it.</li>
                <li>If Android asks, allow your browser to install apps.</li>
                <li>
                  Tap Install. If Play Protect warns you, tap More details, then Install anyway. FunX is not in the
                  Play Store.
                </li>
              </ol>
              <p><strong>Friends without internet?</strong> Send them the file with Quick Share.</p>
            </div>
          </div>
        </section>

        <section className="sky">
          <div className="wrap">
            <h2>What happens in the room stays in the room</h2>
            <p>
              Names, messages and photos go only to the phones in your room. FunX has no server, no account, no ads
              and no tracking.
            </p>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">© 2026 FunX. There is no iPhone version yet.</div>
      </footer>
    </>
  );
}
