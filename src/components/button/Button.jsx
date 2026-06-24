import "./button.css";

const Button = (props) => {
    return (
        <button className="primary-btn" { ...props} >
            {props.text}
        </button>
    );
};

export default Button;