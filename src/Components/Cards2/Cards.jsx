import "./Cards2.css";

const Card3 = ({ tilte, price, benefit1, benefit2, benefit3, benefit4, isPopular = false}) => {
    return (
        <div className={ ` card ${isPopular ? " card-popular " : ""}` }>
            <div className={ ` card-header ${isPopular ? " card-popular " : ""}` }>
                <h3>{ tilte } 
                    <span className={` ${isPopular ? " badge-popular " : ""}`}>
                        { isPopular ? " Popular " : "" }
                    </span>
                </h3>
                <h1>
                    Rp{ price } 
                    <small>/Month</small> 
                </h1> 
            </div>
            <div className="card-body">
                <ul>
                    <li>{ benefit1 }</li>
                    <li>{ benefit2 }</li>
                    <li>{ benefit3 }</li>
                    <li>{ benefit4 }</li>
                </ul>
            </div>
                <button className={ `btn ${isPopular ? " btn-popular " : ""}` }>Purchase Plan</button>
        </div>
    )
};

export default Card3;