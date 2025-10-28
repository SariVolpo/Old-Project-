import react from "react"

export const Form = (props) => {

    let inputs = react.Children.toArray(props.children)

    return <>
    <h1>{props.title}</h1>
        {inputs.map(x => x)}
    </>
}