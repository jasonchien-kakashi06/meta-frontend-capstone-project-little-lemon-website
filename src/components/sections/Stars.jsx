import { StarFillIcon } from "@primer/octicons-react";
/* star color code reference: https://primer.style/product/primitives/color/#foreground */
const Stars = ({number}) => {
    let stars = [];
   for (let i = 0; i < number; i++) {
        stars.push(
            <span key={i}>
                <StarFillIcon style={{color: "#ffec9e"}}/>
            </span>
        );
   }

   return (
        <div>{stars}</div>
   )
}

export default Stars;