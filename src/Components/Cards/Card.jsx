import "./Card.css";

const Card = ({ membership, harga , keterangan1, keterangan2, keterangan3, keterangan4}) => {
    return (
        <div>
            <table className="table">
                <thead className="table-head">
                    <tr>
                        <td>
                            <ul>
                                <li>{ membership }</li>
                                <li>{ harga } <span>/ Month</span></li>
                            </ul>
                        </td>
                    </tr>
                </thead>
                <tbody className="table-body">
                    <tr>
                    <td>
                        <ul>
                            <li>{ keterangan1 }</li>
                            <li>{ keterangan2 }</li>
                            <li>{ keterangan3 }</li>
                            <li>{ keterangan4 }</li>
                        </ul>
                    </td> 
                    </tr>
                    <div className="button1">
                            <button className="button1">Purchase Plan</button>
                    </div>
                    
                </tbody>
            </table>
        </div>
    );
};

export default Card;