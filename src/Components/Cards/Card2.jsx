import "./Card.css";

const Card2 = ({ membership, harga , keterangan1, keterangan2, keterangan3, keterangan4}) => {
    return (
        <div>
            <table className="table1">
                <thead className="table-head1">
                    <tr>
                        <td>
                            <ul>
                                <li>{ membership }</li>
                                <li>{ harga } <span>/ Month</span></li>
                            </ul>
                        </td>
                    </tr>
                </thead>
                <tbody className="table-body1">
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
                    <div className="button2">
                        <button>Purchase Plan</button>
                    </div>        
                </tbody>
            </table>
        </div>
    )
};

export default Card2;