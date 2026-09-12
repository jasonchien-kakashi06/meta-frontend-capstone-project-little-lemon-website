import "./button.css";

/*
* Previous design and implementation
*/
// const Button = (props) => {
//     return (
//         <button className="primary-btn" { ...props} >
//             {props.text}
//         </button>
//     );
// };

const Button = ({text, ...rest}) => {
    return (
        <button className="primary-btn" {...rest}>{text}</button>
    );
}

export default Button;