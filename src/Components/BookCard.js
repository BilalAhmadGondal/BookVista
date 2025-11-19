import React, { Component } from "react";
import "../App.css";
import img1 from "../img1.jpg";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart as faRegularHeart } from '@fortawesome/free-regular-svg-icons';
import withNavigate from "../utils/withNavigate";



export class BookCard extends Component {

  
  handleTitleClick=()=>{
   
    const { id, navigate} = this.props;
 
    navigate(`/book/${id}`)
   


}
  render() {
    const { title, imageUrl, publisher, author, categories , pageCount} = this.props;
const byPrefixAndName = {
  far: { 
    heart: faRegularHeart,
  },
};
 
    return (
      <div className="bookcard">
        <div className="card" style={{ width: "18rem" }}>
          <img
            style={{ width: "190px", height: "250px", objectFit: "cover" }}
            src={imageUrl || img1}
            className="card-img-top"
            alt={title || "No title available"}
          />
          <div className="card-body">
            <span onClick={this.handleTitleClick} className="card-title"  style={{ cursor: "pointer", color: "blue" }}>
              Title: {title || "Unknown Title"}
            </span>
          <span className="myauthor">
  Author: {Array.isArray(author)
    ? author.slice(0, 2).join(", ")     // show first 2 authors only
    : author || "Unknown Author"}
</span>

            <p className="mycategory">
              Category: {categories && categories.length > 0 ? categories.join(", ") : "No Category"}
            </p>
            <p className="mypublisher">
              Publisher: {publisher || "Not Available"}
            </p>
{/* 
<FontAwesomeIcon  className="heart-icon"
  icon={byPrefixAndName.far['heart']}
  style={{ position: "absolute",     // ✅ fix position
    right: "15px",             // ✅ move to right corner
    bottom: "1px",            // ✅ place near bottom
    fontSize: "20px",
    cursor: "pointer"  }}
/> */}

          </div>
        </div>
      </div>
    );
  }
}


export default withNavigate(BookCard); 

