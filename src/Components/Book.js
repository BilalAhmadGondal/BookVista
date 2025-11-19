import React, { useEffect, useState } from "react";
import BookCard from "./BookCard";
import "../App.css";
import { motion, AnimatePresence } from "framer-motion";

const variants = {
  enter: (direction) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction) => ({ x: direction > 0 ? -300 : 300, opacity: 0 }),
};

function Book() {
  const [categories] = useState([
    "fiction",
    "science",
    "technology",
    "business",
    "health",
    "history",
    "education",
    "psychology",
    "art",
    "travel",
  ]);

  const [allBooks, setAllBooks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [booksPerPage] = useState(4);
  const [direction, setDirection] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    const API_KEY = process.env.REACT_APP_GOOGLE_BOOKS_API_KEY;
    const BASE_URL =
      process.env.REACT_APP_BASE_URL ||
      "https://www.googleapis.com/books/v1/volumes";

    if (!API_KEY) {
      console.error("Missing Google Books API key!");
      setLoading(false);
      return;
    }

    const dedupeById = (arr) => {
      const map = new Map();
      for (const it of arr) {
        if (it && it.id) map.set(it.id, it);
      }
      return Array.from(map.values());
    };

    const controllers = [];

    // Create an array of promises for all categories
    const fetchPromises = categories.map((category) => {
      const controller = new AbortController();
      controllers.push(controller);

      const url = `${BASE_URL}?q=subject:${encodeURIComponent(
        category
      )}&orderBy=newest&maxResults=5&key=${API_KEY}`;

      return fetch(url, { signal: controller.signal })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => data?.items || [])
        .catch(() => []); // ignore failed fetches
    });

    Promise.allSettled(fetchPromises).then((results) => {
      if (cancelled) return;
      const allItems = results.flatMap((r) => r.value || []);
      setAllBooks(dedupeById(allItems));
      setLoading(false);
    });

    return () => {
      cancelled = true;
      controllers.forEach((c) => c.abort());
    };
  }, [categories]);

  const totalPages = Math.max(1, Math.ceil(allBooks.length / booksPerPage));
  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = allBooks.slice(indexOfFirstBook, indexOfLastBook);

  function handlePrev() {
    if (isAnimating) return;
    if (currentPage > 1) {
      setDirection(-1);
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentPage((p) => p - 1);
        setIsAnimating(false);
      }, 300);
    }
  }

  function handleNext() {
    if (isAnimating) return;
    if (currentPage < totalPages) {
      setDirection(1);
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentPage((p) => p + 1);
        setIsAnimating(false);
      }, 300);
    }
  }

  if (loading) {
    return <div className="loader">Loading latest books...</div>;
  }

  return (
    <div className="booklibrary">
      <div style={{ position: "relative", overflow: "hidden" }}>
        <AnimatePresence custom={direction} initial={false} mode="wait">
          <motion.div
            key={currentPage}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "tween", duration: 0.35 }}
            style={{
              display: "flex",
              gap: "20px",
              justifyContent: "center",
              padding: "10px",
              flexWrap: "wrap",
            }}
          >
            {currentBooks.map((element, index) => {
              const info = element.volumeInfo || {};
              return (
                <BookCard
                  key={element.id || index}
                  id={element.id}
                  title={info.title || "Unknown Title"}
                  imageUrl={
                    info.imageLinks?.thumbnail || "/placeholder-book.jpg"
                  }
                  publisher={info.publisher || "Unknown Publisher"}
                  author={info.authors || "Unknown Author"}
                  categories={info.categories || ""}
                  infoLink={element.volumeInfo.infoLink} 
                  pageCount={element.pageCount}
                  previewLink={element.previewLink}
                  downloadLink={element.downloadLink}
                  
                />
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {totalPages > 1 && (
        <div className="paginationbuttons">
          <button
            className="prevbutton"
            disabled={currentPage === 1 || isAnimating}
            onClick={handlePrev}
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>

          <button
            className="nextbutton"
            disabled={currentPage === totalPages || isAnimating}
            onClick={handleNext}
          >
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      )}
    </div>
  );
}

export default Book;
