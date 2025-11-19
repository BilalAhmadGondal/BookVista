import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import '../App.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart as faRegularHeart } from '@fortawesome/free-regular-svg-icons';
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar  from "./Navbar";
import AudioPlayer from "./AudioPlayer";

import Footer from '../Components/Footer';
const BookInfo = () => {
  const [showPreview, setShowPreview] = useState(false);

const byPrefixAndName = {
  far: { // "far" stands for Font Awesome Regular
    heart: faRegularHeart,
  },
};
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

 const navigate = useNavigate();

const handlePreviewClick = () => {
  if (volumeInfo?.previewLink) {
    navigate("/preview", { state: { previewLink: volumeInfo.previewLink } }); // ✅ Pass it to next page
  } else {
    alert("No preview link available!");
  }
};

const handlePDFlink = () => {
  const title = book?.volumeInfo?.title;
  const pdfLink = book?.accessInfo?.pdf?.downloadLink;

  if (pdfLink) {
    
    window.open(pdfLink, "_blank");
  } else {
    
    const searchUrl = `https://www.google.com/search?q=${title}+pdf`;
    window.open(searchUrl, "_blank");
  }
};

const [aiSummary, setAiSummary] = useState("");

  useEffect(() => {
    // Suppose you generate AI summary here
    const generatedSummary = "This is the AI generated summary of the book...";
    setAiSummary(generatedSummary);
  }, []);

  useEffect(() => {
    const fetchBookData = async () => {
      try {
        const response = await fetch(`https://www.googleapis.com/books/v1/volumes/${id}`);
        const data = await response.json();
        setBook(data);
      } catch (error) {
        console.error("Error fetching book details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookData();
  }, [id]);

  if (loading) return <h3>Loading book details...</h3>;
  if (!book || !book.volumeInfo) return <h3>No details found for this book.</h3>;

  const volumeInfo = book.volumeInfo;

  return (
    <>
    <div className="bookmainsection" style={{ padding: "20px" }}>

      
               <header className="myheader">
                        
                           <Navbar/>
                        </header>

      <div className="bookimage">
      <img  
        src={volumeInfo?.imageLinks?.thumbnail || "https://via.placeholder.com/150"} style={{width: "200px" , height: "290px"}}
        alt={volumeInfo?.title || "No title"}

        
      />
     <button className="wishlistbutton" onClick={() => alert("Added to Wishlist!")}>
  <FontAwesomeIcon
    className="heart-icon"
    icon={byPrefixAndName.far["heart"]}
  />
  <span className="buttontext">Add to Wishlist</span>
</button>

      
      
    <button className="summarybutton" onClick={handlePDFlink}>
  
  <span className="s-innertext">PDF Link</span>
</button>
  

      </div>

       <div className="bookdetails">
       <p className="mybooktitle"> {volumeInfo?.title || "Unknown"}</p>

      <p><strong>Authors:</strong> {volumeInfo?.authors?.join(", ") || "Unknown"}</p>
      <p><strong>Publisher:</strong> {volumeInfo?.publisher || "Not available"}</p>
      <p><strong>Category:</strong> {volumeInfo?.categories}</p>

      <p><strong>Published Date:</strong> {volumeInfo?.publishedDate || "N/A"}</p>
      <p><strong>PageCount:</strong> {volumeInfo?.pageCount}</p>
   

       </div>
     
     
    </div>


      
      <div className="description"style={{padding: "20px"}}>
        <p><strong>Description:</strong> {volumeInfo.description|| "No description is available"}</p>
      </div>
    


     
     <div className="summarysection" style={{padding: "20px" }}>

 <strong>Summary:</strong>

   

    <button className="summarybutton" onClick={() => alert("Summary is generating...")}>
  
  <span className="s-innertext">AI Generate Summary</span>
</button>
  
       
  

 
     </div> 


      <div className="summarysection">
      
      <strong>AI Summary:</strong>
  <p>{aiSummary || "Generating summary..."}</p>

  {aiSummary && <AudioPlayer text={aiSummary} />}


      
    </div>

      <footer className="footerblock">
        <div className="myfooter">
          <Footer />
        </div>
      </footer>

  </>

);
};

export default BookInfo;
