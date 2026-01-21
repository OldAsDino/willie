import "./WorkCardStyles.css";
import { NavLink } from "react-router-dom";

const WorkCard = (props) => {
  return (
    <div className="project-card">
        <img src={props.imgsrc} alt="image" />
        <h2 className="project-title">{props.title}</h2>
        <div className="pro-details">
            <p>{props.text}</p>
            <div className="pro-buttons">
                <NavLink to = {props.view} className="button-40"> View </NavLink>
                <NavLink to = "url.com" className="button-40"> Source </NavLink>
                </div>
        </div>
    </div>
  )
}

export default WorkCard
