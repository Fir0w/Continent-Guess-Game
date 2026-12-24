import { useState } from "react";
import styles from "./GameContainer.module.css";
import continentData from "./continents.json";

const shuffle = (items) => [...items].sort(() => Math.random() - 0.5);
const createDeck = () => shuffle(continentData).slice(0, 7);

const createChoices = (target, deck) => {
  const distractors = deck.filter((continent) => continent.name !== target.name);
  const distractor = distractors[Math.floor(Math.random() * distractors.length)];
  return shuffle([target, distractor]);
};

const GameContainer = () => {
  const [deck, setDeck] = useState(createDeck);
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const target = deck[round];
  const choices = target ? createChoices(target, deck) : [];

  const handleAnswer = (answer) => {
    if (!target || finished) return;

    if (answer === target.name) setScore((current) => current + 1);

    if (round === deck.length - 1) setFinished(true);
    else setRound((current) => current + 1);
  };

  const restart = () => {
    setDeck(createDeck());
    setRound(0);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <section className={styles.gameContainer}>
        <span className={styles.kicker}>Round complete</span>
        <h1>Geography report</h1>
        <div className={styles.score}>{score}<small>/ {deck.length}</small></div>
        <p className={styles.summary}>
          {score === deck.length
            ? "Perfect round. Your continent recognition is on point."
            : `You identified ${score} of ${deck.length} continent outlines.`}
        </p>
        <button type="button" onClick={restart}>Run again</button>
      </section>
    );
  }

  return (
    <section className={styles.gameContainer}>
      <div className={styles.gameHeader}>
        <div>
          <span className={styles.kicker}>Continent identification</span>
          <h1>Which continent is this?</h1>
        </div>
        <div className={styles.round}>Round {round + 1} / {deck.length}</div>
      </div>
      <div className={styles.progress}>
        <span style={{ width: `${((round + 1) / deck.length) * 100}%` }} />
      </div>
      <div className={styles.img}>
        <img src={target.img} alt="Outline map for the current geography question" />
      </div>
      <div className={styles.guess}>
        {choices.map((choice) => (
          <button type="button" key={choice.name} onClick={() => handleAnswer(choice.name)}>
            {choice.name}
          </button>
        ))}
      </div>
      <div className={styles.gameMeta}>
        <span><b>{score}</b> correct</span>
        <span><b>{deck.length - round - 1}</b> remaining</span>
      </div>
    </section>
  );
};

export default GameContainer;
