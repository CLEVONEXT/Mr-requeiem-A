import styled from "styled-components";

const Card = ({ image, title, badge, onClick }) => {
  return (

    <StyledWrapper onClick={onClick}>

      <div className="card">

        <img src={image} alt={title} />

        <div className="overlay">

          <span className="badge">{badge}</span>

          <h3>{title}</h3>

        </div>

      </div>

    </StyledWrapper>

  );
};

const StyledWrapper = styled.div`

.card{

position:relative;
width:220px;
height:280px;
overflow:hidden;
border-radius:12px;
cursor:pointer;
transition:transform 0.3s ease;

}

.card:hover{
transform:scale(1.05);
}

.card img{
width:100%;
height:100%;
object-fit:cover;
}

.overlay{

position:absolute;
bottom:0;
width:100%;
padding:15px;
background:linear-gradient(transparent,rgba(0,0,0,0.8));
color:white;

}

.badge{
font-size:12px;
background:#ffffff22;
padding:3px 8px;
border-radius:6px;
}

`;

export default Card;