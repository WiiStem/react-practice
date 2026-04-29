import { useState } from "react";

function App() {
  return (
    <>
      <div className="container">
        <HeroQuotes imgSrc="./src/assets/sky.jpg"></HeroQuotes>
      </div>
    </>
  );
}

function HeroQuotes({ imgSrc }) {
  const quotes = [
    "There are only two ways to live your life. One is as though nothing is a miracle. The other is as though everything is a miracle.",
    "You miss 100% of the shots you don’t take.",
    "The only way to do great work is to love what you do.",
    "Don’t wait. The time will never be just right.",
    "Believe you can and you’re halfway there.",
    "The best way to predict the future is to create it.",
    "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
    "The future belongs to those who believe in the beauty of their dreams.",
    "Success usually comes to those who are too busy to be looking for it.",
    "Don’t watch the clock; do what it does. Keep going.",
    "In the middle of every difficulty lies opportunity.",
    "Success is not in what you have, but who you are.",
    "It always seems impossible until it’s done.",
    "You don’t have to be great to start, but you have to start to be great.",
    "The only limit to our realization of tomorrow is our doubts of today.",
  ];

  const [quote, setQuote] = useState(quotes[0]);

  const getNewQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  const styles = {
    background: `url(${imgSrc})`,
    backgroundSize: "cover",
  };
  return (
    <div className="px-4 py-5 my-5 text-center" style={styles}>
      <h1 className="display-5 fw-bold">Quotes that have Inspiration</h1>
      <div className="col-lg-6 mx-auto">
        <p className="lead mb-4">{quote}</p>
        <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
          <button
            onClick={getNewQuote}
            type="button"
            className="btn btn-primary btn-lg px-4 gap-3"
          >
            New Quote
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
