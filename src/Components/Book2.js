import React, { useEffect, useState } from 'react';
import BookCard from "./BookCard";
import '../App.css';
import { motion, AnimatePresence } from 'framer-motion';

const variants = {
  enter: (direction) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction) => ({ x: direction > 0 ? -300 : 300, opacity: 0 }),
};

function Book2() {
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

    async function fetchBooks() {
      setLoading(true);

      const API_KEY = process.env.REACT_APP_GOOGLE_BOOKS_API_KEY || "YOUR_API_KEY_HERE";
      const BASE_URL =
        process.env.REACT_APP_BASE_URL ||
        "https://www.googleapis.com/books/v1/volumes";

      if (!API_KEY) {
        console.warn("⚠️ Missing Google Books API key!");
      }

      try {
        const responses = await Promise.all(
          categories.map((category) =>
            fetch(
              `${BASE_URL}?q=subject:${encodeURIComponent(category)}+best+books&orderBy=relevance&maxResults=5&key=${API_KEY}`

            ).then((res) => (res.ok ? res.json() : null))
          )
        );

        if (cancelled) return;

        const books = responses
          .filter(Boolean)
          .flatMap((r) => r.items || [])
          .filter(Boolean);

        // Remove duplicates
        const uniqueBooks = Array.from(new Map(books.map((b) => [b.id, b])).values());

        setAllBooks(uniqueBooks);
      } catch (err) {
        console.error("Error fetching books:", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchBooks(); 

    return () => {
      cancelled = true;
    };
  }, [categories]);

  const totalPages = Math.max(1, Math.ceil(allBooks.length / booksPerPage));
  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = allBooks.slice(indexOfFirstBook, indexOfLastBook);

  function handlePrev() {
    if (isAnimating || currentPage === 1) return;
    setDirection(-1);
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentPage((p) => p - 1);
      setIsAnimating(false);
    }, 300);
  }

  function handleNext() {
    if (isAnimating || currentPage === totalPages) return;
    setDirection(1);
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentPage((p) => p + 1);
      setIsAnimating(false);
    }, 300);
  }

  return (
    <div className="booklibrary">
      {loading ? (
        <p style={{ textAlign: "center", fontSize: "18px" }}>📚 Loading trending books...</p>
      ) : allBooks.length === 0 ? (
        <p style={{ textAlign: "center", fontSize: "18px" }}>❌ No books found. Try again later.</p>
      ) : (
        <>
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
                      imageUrl={info.imageLinks?.thumbnail || ""}
                      publisher={info.publisher || "Unknown"}
                      author={info.authors|| []}
                      categories={info.categories || []}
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
        </>
      )}
    </div>
  );
}

export default Book2;
